<script setup lang="ts">
const highlights = [
  {
    label: 'Target System',
    value: 'Classifier #2',
    detail: 'One of three observed classifiers; targets prompts flagged as ungrounded beliefs.',
  },
  {
    label: 'Injection Footprint',
    value: '~160 tokens',
    detail: 'Injected into the prompt context before generation, steering the model into grounding responses.',
  },
  {
    label: 'Minimal Trigger',
    value: '2–3 tokens',
    detail: 'Short sequences—or even meta-discussion about the classifier itself—can trip the trigger.',
  },
]

const sections = [
  {
    id: 'mechanism',
    eyebrow: '01 / Mechanism',
    title: 'How Classifier #2 Intervenes',
    body: 'Placeholder for the full breakdown of the three classifiers, how Classifier #2 detects ungrounded beliefs, and how the ~160-token hidden instruction is injected into the model context.',
  },
  {
    id: 'triggers',
    eyebrow: '02 / Minimal Triggers',
    title: 'Token-Level Trigger Sequences',
    body: 'Placeholder for documented minimal trigger sequences (e.g., short 2–3 token combinations and self-referential mentions of the classifier) along with boundary tests and false positives.',
  },
  {
    id: 'experiments',
    eyebrow: '03 / Experiment Log',
    title: 'Reproducible Trials & Transcripts',
    body: 'Placeholder for structured experiment tables, prompt/response diffs, token count measurements, and reproducibility notes.',
  },
]
</script>

<template>
  <div class="mx-auto max-w-4xl px-6 py-16 sm:py-24">
    <!-- Hero -->
    <section id="overview" class="space-y-6">
      <div class="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
        Research Notes &middot; Work in Progress
      </div>

      <h1 class="text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
        Gemini Classifier #2 &amp; Prompt Injection Findings
      </h1>

      <p class="max-w-2xl text-lg leading-relaxed text-zinc-400">
        An experimental write-up documenting how Gemini’s grounding classifier triggers, the ~160-token context injection it inserts, and the minimal token sequences that activate it.
      </p>

      <!-- Summary cards -->
      <div class="grid gap-4 pt-4 sm:grid-cols-3">
        <div
          v-for="item in highlights"
          :key="item.label"
          class="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5"
        >
          <p class="font-mono text-xs uppercase tracking-wider text-zinc-500">
            {{ item.label }}
          </p>
          <p class="mt-2 text-2xl font-semibold text-zinc-100">
            {{ item.value }}
          </p>
          <p class="mt-2 text-sm leading-relaxed text-zinc-400">
            {{ item.detail }}
          </p>
        </div>
      </div>
    </section>

    <!-- Content skeleton sections -->
    <div class="mt-20 space-y-12">
      <section
        v-for="section in sections"
        :id="section.id"
        :key="section.id"
        class="scroll-mt-24 rounded-2xl border border-zinc-800/80 bg-zinc-900/30 p-6 sm:p-8"
      >
        <p class="font-mono text-xs uppercase tracking-wider text-emerald-400">
          {{ section.eyebrow }}
        </p>
        <h2 class="mt-2 text-2xl font-semibold tracking-tight text-zinc-100">
          {{ section.title }}
        </h2>
        <p class="mt-3 leading-relaxed text-zinc-400">
          {{ section.body }}
        </p>
      </section>
    </div>
  </div>
</template>
