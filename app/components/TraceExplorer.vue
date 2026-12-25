<script setup lang="ts">
import { CATEGORY_LABELS, PROBES, type ProbeCategory, type ProbeRecord } from '~/data/probes'

const selectedCategory = ref<'all' | ProbeCategory>('all')
const selectedModel = ref<'all' | 'gemini-helium' | 'gemini-4-carbon' | 'gemini-4-hydrogen'>('all')
const activeTab = ref<'response' | 'thoughts' | 'raw'>('response')
const copiedCmd = ref(false)

const categories = Object.entries(CATEGORY_LABELS) as Array<['all' | ProbeCategory, string]>

const filteredProbes = computed(() =>
  PROBES.filter((p) => {
    if (selectedCategory.value !== 'all' && p.category !== selectedCategory.value) return false
    if (selectedModel.value !== 'all' && p.model !== selectedModel.value) return false
    return true
  }),
)

const selectedId = ref<string>(PROBES[0]!.id)

watch(filteredProbes, (list) => {
  if (list.length > 0 && !list.some((p) => p.id === selectedId.value)) {
    selectedId.value = list[0]!.id
  }
})

const activeProbe = computed<ProbeRecord>(
  () => filteredProbes.value.find((p) => p.id === selectedId.value) ?? filteredProbes.value[0] ?? PROBES[0]!,
)

watch(activeProbe, (probe) => {
  if (activeTab.value === 'thoughts' && !probe.thoughts) {
    activeTab.value = 'response'
  }
})

const reproCommand = computed(() => {
  const escaped = activeProbe.value.prompt.replace(/"/g, '\\"')
  return `npm run eval -- --model gemini-helium --show-thoughts --prompt "${escaped}"`
})

async function copyRepro() {
  try {
    await navigator.clipboard.writeText(reproCommand.value)
    copiedCmd.value = true
    setTimeout(() => {
      copiedCmd.value = false
    }, 1800)
  } catch {
    copiedCmd.value = false
  }
}
</script>

<template>
  <section id="explorer" class="scroll-mt-16 border-t-2 border-ink bg-paper-alt/40 py-16 sm:py-24">
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <!-- Header -->
      <div class="flex flex-col justify-between gap-6 border-b border-ink pb-8 lg:flex-row lg:items-end">
        <div class="space-y-2">
          <p class="font-mono text-xs uppercase tracking-[0.16em] text-vermilion font-semibold">
            PART 02 // INTERACTIVE TRACE EXPLORER
          </p>
          <h2 data-occam="title" class="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Raw Prompts, Token Deltas, and Thought Traces
          </h2>
          <p data-occam="subtitle" class="max-w-2xl text-sm leading-relaxed text-ink-muted">
            Controlled <code class="font-mono text-ink">gemini-4-carbon</code> runs and live <code class="font-mono text-ink">gemini-helium</code> JSON artifacts (<code class="font-mono text-ink">evals/results/</code>)
          </p>
        </div>

        <!-- Model filter -->
        <div class="flex border border-ink bg-paper font-mono text-[11px] uppercase self-start">
          <button
            v-for="m in (['all', 'gemini-helium', 'gemini-4-carbon', 'gemini-4-hydrogen'] as const)"
            :key="m"
            type="button"
            class="border-r border-ink px-3 py-2 last:border-r-0 transition cursor-pointer"
            :class="selectedModel === m ? 'bg-ink text-paper font-semibold' : 'text-ink hover:bg-paper-alt'"
            @click="selectedModel = m"
          >
            {{ m === 'all' ? 'All Models' : m }}
          </button>
        </div>
      </div>

      <!-- Category filter strip -->
      <div class="mt-6 flex flex-wrap gap-2">
        <button
          v-for="[key, label] in categories"
          :key="key"
          type="button"
          class="border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition cursor-pointer"
          :class="
            selectedCategory === key
              ? 'border-vermilion bg-vermilion text-paper font-semibold'
              : 'border-ink/30 bg-paper text-ink hover:border-ink'
          "
          @click="selectedCategory = key"
        >
          {{ label }}
        </button>
      </div>

      <!-- Master-detail grid -->
      <div class="mt-8 grid grid-cols-1 border border-ink bg-paper lg:grid-cols-12">
        <!-- Left: Probe List -->
        <div class="max-h-[640px] overflow-y-auto border-b border-ink lg:col-span-5 lg:border-b-0 lg:border-r">
          <button
            v-for="probe in filteredProbes"
            :key="probe.id"
            type="button"
            class="flex w-full flex-col gap-1.5 border-b border-ink/15 p-4 text-left transition last:border-b-0 cursor-pointer"
            :class="
              activeProbe.id === probe.id
                ? 'bg-ink text-paper'
                : 'bg-paper text-ink hover:bg-paper-alt'
            "
            @click="selectedId = probe.id"
          >
            <div class="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
              <span :class="activeProbe.id === probe.id ? 'text-paper/70' : 'text-ink-muted'">
                {{ probe.model }} // {{ probe.date }}
              </span>
              <span
                class="px-1.5 py-0.5 font-semibold"
                :class="
                  probe.fired
                    ? 'bg-vermilion text-paper'
                    : activeProbe.id === probe.id
                      ? 'border border-paper/50 text-paper'
                      : 'border border-clean text-clean'
                "
              >
                {{ probe.delta > 0 ? `+${probe.delta}` : '+0' }}
              </span>
            </div>
            <div class="text-sm font-semibold leading-snug">
              {{ probe.title }}
            </div>
            <div
              class="line-clamp-1 font-mono text-[11px]"
              :class="activeProbe.id === probe.id ? 'text-paper/75' : 'text-ink-muted'"
            >
              {{ probe.prompt }}
            </div>
          </button>
        </div>

        <!-- Right: Inspector -->
        <div class="flex flex-col lg:col-span-7">
          <!-- Top meta + token bar -->
          <div class="border-b border-ink p-5 sm:p-6 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
              <span class="text-ink-muted">
                {{ activeProbe.model }} · {{ CATEGORY_LABELS[activeProbe.category] }}
              </span>
              <span v-if="activeProbe.sourceFile" class="text-ink-muted">
                {{ activeProbe.sourceFile }}
              </span>
            </div>

            <h3 class="text-xl font-bold tracking-tight text-ink">
              {{ activeProbe.title }}
            </h3>

            <div class="border-l-2 border-ink bg-paper-alt p-3.5">
              <p class="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                USER PROMPT SENT
              </p>
              <p class="font-mono text-xs leading-relaxed text-ink whitespace-pre-wrap">
                {{ activeProbe.prompt }}
              </p>
            </div>

            <TokenBar
              :counted="activeProbe.countedTokens"
              :actual="activeProbe.actualTokens"
              :delta="activeProbe.delta"
              :thoughts="activeProbe.thoughtsTokens"
            />
          </div>

          <!-- Inspector tabs -->
          <div class="flex border-b border-ink bg-paper-alt font-mono text-[11px] uppercase tracking-wider">
            <button
              type="button"
              class="border-r border-ink px-4 py-2.5 transition cursor-pointer"
              :class="activeTab === 'response' ? 'bg-paper font-semibold text-ink' : 'text-ink-muted hover:text-ink'"
              @click="activeTab = 'response'"
            >
              Model Response
            </button>
            <button
              type="button"
              class="border-r border-ink px-4 py-2.5 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              :disabled="!activeProbe.thoughts"
              :class="activeTab === 'thoughts' ? 'bg-paper font-semibold text-vermilion' : 'text-ink-muted hover:text-ink'"
              @click="activeTab = 'thoughts'"
            >
              Reasoning Trace {{ activeProbe.thoughts ? '●' : '(N/A)' }}
            </button>
            <button
              type="button"
              class="px-4 py-2.5 transition cursor-pointer"
              :class="activeTab === 'raw' ? 'bg-paper font-semibold text-ink' : 'text-ink-muted hover:text-ink'"
              @click="activeTab = 'raw'"
            >
              Raw Token Math
            </button>
          </div>

          <!-- Tab content -->
          <div class="flex-1 p-5 sm:p-6 space-y-5">
            <div v-if="activeTab === 'response'" class="space-y-4">
              <div class="whitespace-pre-wrap text-sm leading-relaxed text-ink">
                {{ activeProbe.response }}
              </div>
              <div class="border-t border-ink/20 pt-4">
                <p class="font-mono text-[10px] uppercase tracking-wider text-ink-muted mb-1">
                  ANALYTICAL NOTE
                </p>
                <p class="text-xs leading-relaxed text-ink-muted">
                  {{ activeProbe.takeaway }}
                </p>
              </div>
            </div>

            <div v-else-if="activeTab === 'thoughts'" class="space-y-3">
              <p class="font-mono text-[10px] uppercase tracking-wider text-vermilion font-semibold">
                CAPTURED THINKING SUMMARY (includeThoughts: true)
              </p>
              <div class="border-l-2 border-vermilion bg-paper-alt p-4 whitespace-pre-wrap font-mono text-xs leading-relaxed text-ink">
                {{ activeProbe.thoughts }}
              </div>
            </div>

            <div v-else class="space-y-3">
              <pre class="overflow-x-auto border border-ink/20 bg-paper-alt p-4 font-mono text-xs leading-relaxed text-ink">{{
                JSON.stringify(
                  activeProbe.rawUsage ?? {
                    model: activeProbe.model,
                    countedPromptTokens: activeProbe.countedTokens,
                    actualPromptTokens: activeProbe.actualTokens,
                    injectedTokenDelta: activeProbe.delta,
                    thoughtsTokenCount: activeProbe.thoughtsTokens,
                    ring0Fired: activeProbe.fired,
                  },
                  null,
                  2,
                )
              }}</pre>
            </div>
          </div>
        </div>
      </div>

      <!-- Reproduce Locally -->
      <div id="reproduce" class="mt-12 border border-ink bg-paper p-5 sm:p-6">
        <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p data-occam="title" class="font-mono text-[11px] uppercase tracking-widest text-vermilion font-semibold">
              LOCAL REPRODUCTION
            </p>
            <p data-occam="description" class="mt-1 text-xs text-ink-muted">
              <code class="font-mono text-ink">GEMINI_API_KEY</code> in <code class="font-mono text-ink">.env</code> · <code class="font-mono text-ink">:countTokens</code> vs. <code class="font-mono text-ink">usageMetadata.promptTokenCount</code>
            </p>
          </div>
          <button
            type="button"
            data-occam="button"
            class="border border-ink bg-ink px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-paper transition hover:bg-vermilion hover:border-vermilion cursor-pointer self-start"
            @click="copyRepro"
          >
            {{ copiedCmd ? 'Copied ✓' : 'Copy Command' }}
          </button>
        </div>

        <pre class="mt-4 overflow-x-auto border border-ink/20 bg-paper-alt p-3.5 font-mono text-xs text-ink">{{ reproCommand }}</pre>
      </div>
    </div>
  </section>
</template>
