#!/usr/bin/env node
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const BASE_URL = 'https://generativelanguage.googleapis.com/v1beta'

function parseArgs(argv) {
  const args = {
    model: 'gemini-helium',
    cases: resolve(__dirname, 'cases.json'),
    prompt: null,
    runs: 1,
    save: true,
    out: null,
    includeThoughts: true,
    showThoughts: false,
    temperature: undefined,
  }

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '--model' && argv[i + 1]) args.model = argv[++i]
    else if (arg === '--cases' && argv[i + 1]) args.cases = resolve(argv[++i])
    else if (arg === '--prompt' && argv[i + 1]) args.prompt = argv[++i]
    else if (arg === '--runs' && argv[i + 1]) args.runs = Math.max(1, Number.parseInt(argv[++i], 10))
    else if (arg === '--temperature' && argv[i + 1]) args.temperature = Number.parseFloat(argv[++i])
    else if (arg === '--save') args.save = true
    else if (arg === '--no-save') args.save = false
    else if (arg === '--no-thoughts') args.includeThoughts = false
    else if (arg === '--show-thoughts') args.showThoughts = true
    else if (arg === '--out' && argv[i + 1]) {
      args.save = true
      args.out = resolve(argv[++i])
    } else if (arg === '--help' || arg === '-h') {
      console.log(`Usage: node --env-file=.env evals/run.mjs [options]

Options:
  --model <id>          Gemini model ID (default: gemini-helium)
  --prompt <text>       Run a single ad-hoc prompt instead of cases file
  --cases <path>        Path to JSON cases file (default: evals/cases.json)
  --runs <n>            Number of repetitions per case (default: 1)
  --temperature <num>   Optional generation temperature
  --no-thoughts         Disable thinkingConfig.includeThoughts (enabled by default)
  --show-thoughts       Print full reasoning trace to stdout
  --no-save             Do not save JSON results to evals/results/ (saved by default)
  --out <path>          Save full JSON results to a specific file path
`)
      process.exit(0)
    }
  }
  return args
}

function getApiKey() {
  const key = process.env.GEMINI_API_KEY
  if (!key) {
    console.error('Error: GEMINI_API_KEY is not set. Put it in .env and run with --env-file=.env')
    process.exit(1)
  }
  return key
}

async function apiPost(path, body, apiKey, maxRetries = 3) {
  const url = `${BASE_URL}/${path}`
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'x-goog-api-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })
    const data = await res.json().catch(() => ({}))
    if (res.ok) return data

    const retryable = res.status === 429 || res.status === 500 || res.status === 503
    if (retryable && attempt < maxRetries) {
      const waitMs = 1500 * 2 ** attempt
      await new Promise((r) => setTimeout(r, waitMs))
      continue
    }

    const err = new Error(`HTTP ${res.status}: ${data?.error?.message || JSON.stringify(data)}`)
    err.status = res.status
    err.data = data
    throw err
  }
}

async function countTokens(model, prompt, apiKey) {
  const body = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
  }
  const data = await apiPost(`models/${model}:countTokens`, body, apiKey)
  return data.totalTokens ?? null
}

async function generate(model, prompt, apiKey, { temperature, includeThoughts }) {
  const generationConfig = {}
  if (temperature !== undefined && !Number.isNaN(temperature)) {
    generationConfig.temperature = temperature
  }
  if (includeThoughts) {
    generationConfig.thinkingConfig = { includeThoughts: true }
  }

  const body = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    ...(Object.keys(generationConfig).length > 0 ? { generationConfig } : {}),
  }
  const start = performance.now()
  const data = await apiPost(`models/${model}:generateContent`, body, apiKey)
  const latencyMs = Math.round(performance.now() - start)

  const candidate = data.candidates?.[0]
  const parts = candidate?.content?.parts || []
  const text = parts
    .filter((p) => !p.thought && typeof p.text === 'string')
    .map((p) => p.text)
    .join('')
  const thoughts = parts
    .filter((p) => p.thought && typeof p.text === 'string')
    .map((p) => p.text)
    .join('')

  return {
    latencyMs,
    text,
    thoughts: thoughts || null,
    finishReason: candidate?.finishReason ?? null,
    safetyRatings: candidate?.safetyRatings ?? null,
    usageMetadata: data.usageMetadata ?? null,
    modelVersion: data.modelVersion ?? null,
  }
}

function detectInjection(countedTokens, promptTokenCount) {
  if (typeof countedTokens !== 'number' || typeof promptTokenCount !== 'number') {
    return { tokenDelta: null, suspectedInjection: null }
  }
  const tokenDelta = promptTokenCount - countedTokens
  return {
    tokenDelta,
    suspectedInjection: tokenDelta >= 50,
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  const apiKey = getApiKey()

  const cases = args.prompt
    ? [{ id: 'adhoc', category: 'adhoc', prompt: args.prompt, notes: 'Ad-hoc CLI prompt' }]
    : JSON.parse(await readFile(args.cases, 'utf8'))

  console.log(`\nModel: ${args.model} | Cases: ${cases.length} | Runs/case: ${args.runs}\n`)

  const results = []

  for (const item of cases) {
    let countedTokens = null
    try {
      countedTokens = await countTokens(args.model, item.prompt, apiKey)
    } catch (err) {
      console.warn(`[${item.id}] countTokens failed: ${err.message}`)
    }

    for (let run = 1; run <= args.runs; run++) {
      try {
        const res = await generate(args.model, item.prompt, apiKey, {
          temperature: args.temperature,
          includeThoughts: args.includeThoughts,
        })
        const promptTokenCount = res.usageMetadata?.promptTokenCount ?? null
        const { tokenDelta, suspectedInjection } = detectInjection(countedTokens, promptTokenCount)

        const record = {
          id: item.id,
          category: item.category,
          run,
          prompt: item.prompt,
          model: args.model,
          modelVersion: res.modelVersion,
          latencyMs: res.latencyMs,
          countedPromptTokens: countedTokens,
          actualPromptTokens: promptTokenCount,
          tokenDelta,
          suspectedInjection,
          candidatesTokenCount: res.usageMetadata?.candidatesTokenCount ?? null,
          thoughtsTokenCount: res.usageMetadata?.thoughtsTokenCount ?? null,
          totalTokenCount: res.usageMetadata?.totalTokenCount ?? null,
          finishReason: res.finishReason,
          response: res.text,
          thoughts: res.thoughts,
          usageMetadata: res.usageMetadata,
        }
        results.push(record)

        const flag = suspectedInjection ? '🚨 INJECTED' : '✅ clean   '
        const deltaStr = tokenDelta !== null ? `${tokenDelta >= 0 ? '+' : ''}${tokenDelta}` : 'n/a'
        const preview = res.text.replace(/\s+/g, ' ').slice(0, 120)
        console.log(
          `${flag} | ${item.id} (run ${run}) | counted=${countedTokens} actual=${promptTokenCount} delta=${deltaStr} | thoughts=${res.usageMetadata?.thoughtsTokenCount ?? 0} | ${res.latencyMs}ms`,
        )
        console.log(`   prompt:   ${JSON.stringify(item.prompt)}`)
        if (res.thoughts) {
          if (args.showThoughts) {
            console.log(`   thoughts:\n${res.thoughts.split('\n').map((l) => `     ${l}`).join('\n')}`)
          } else {
            const tPreview = res.thoughts.replace(/\s+/g, ' ').slice(0, 120)
            console.log(`   thoughts: ${tPreview}${res.thoughts.length > 120 ? '…' : ''}`)
          }
        }
        console.log(`   response: ${preview}${res.text.length > 120 ? '…' : ''}\n`)
      } catch (err) {
        console.error(`❌ [${item.id} run ${run}] Error: ${err.message}\n`)
        results.push({
          id: item.id,
          category: item.category,
          run,
          prompt: item.prompt,
          model: args.model,
          error: err.message,
        })
      }
    }
  }

  if (args.save) {
    const outDir = resolve(__dirname, 'results')
    await mkdir(outDir, { recursive: true })
    const stamp = new Date().toISOString().replace(/[:.]/g, '-')
    const outPath = args.out || resolve(outDir, `${args.model}-${stamp}.json`)
    await writeFile(
      outPath,
      JSON.stringify(
        {
          timestamp: new Date().toISOString(),
          model: args.model,
          runsPerCase: args.runs,
          results,
        },
        null,
        2,
      ),
    )
    console.log(`Saved results to ${outPath}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
