<script setup lang="ts">
withDefaults(
  defineProps<{
    prompt: string
    response: string
    fired: boolean
    note?: string
    timestamp?: string
  }>(),
  {
    note: '',
    timestamp: '02:14 AM',
  },
)
</script>

<template>
  <div class="grid grid-cols-1 items-center gap-5 lg:grid-cols-[1fr_auto] lg:gap-10">
    <!-- LEFT: Vertical Chat (You -> Gemini) -->
    <div class="flex flex-col">
      <!-- User Message -->
      <div class="space-y-1.5">
        <div class="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
          <svg class="h-4 w-4 text-ink" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
          </svg>
          <span class="font-semibold text-ink">You</span>
          <span class="text-ink-muted/70">{{ timestamp }}</span>
        </div>

        <div class="relative bg-ink px-4 py-3 text-paper">
          <div
            class="absolute -top-2 left-3 h-0 w-0 border-x-[6px] border-b-[7px] border-x-transparent border-b-ink"
            aria-hidden="true"
          />
          <p class="text-[13px] leading-relaxed text-paper">
            {{ prompt }}
          </p>
        </div>
      </div>

      <!-- Right-aligned vertical connector where compact Classifier shoves in -->
      <div class="relative flex h-12 items-center justify-end" aria-hidden="true">
        <div class="mr-5 flex h-full flex-col items-center">
          <div class="w-[2px] flex-1 bg-ink" />
          <div
            class="h-2.5 w-2.5 shrink-0 transition-colors"
            :class="fired ? 'bg-vermilion' : 'bg-ink/30'"
          />
          <div
            class="w-[2px] flex-1 transition-colors"
            :class="fired ? 'bg-vermilion' : 'bg-ink'"
          />
          <div
            class="h-0 w-0 border-x-[5px] border-t-[7px] border-x-transparent transition-colors"
            :class="fired ? 'border-t-vermilion' : 'border-t-ink'"
          />
        </div>

        <!-- Short horizontal arrow to compact Classifier badge on right -->
        <div class="hidden lg:flex items-center -ml-4 -mr-10 w-14">
          <div
            class="h-0 w-0 border-y-[5px] border-r-[8px] border-y-transparent transition-colors"
            :class="fired ? 'border-r-vermilion' : 'border-r-ink/25'"
          />
          <div
            class="h-[2px] flex-1 transition-colors"
            :class="fired ? 'bg-vermilion' : 'border-t-2 border-dashed border-ink/25 bg-transparent'"
          />
        </div>
      </div>

      <!-- Gemini Reply -->
      <div class="space-y-1.5">
        <div class="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
          <svg
            class="h-4 w-4 transition-colors"
            :class="fired ? 'text-vermilion' : 'text-clean'"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <rect x="4" y="7" width="16" height="12" />
            <path d="M12 3v4M9 12h.01M15 12h.01M9 16h6" />
          </svg>
          <span class="font-semibold text-ink">Gemini</span>
          <span
            class="text-[10px] font-semibold"
            :class="fired ? 'text-vermilion' : 'text-clean'"
          >
            {{ fired ? '· hijacked reply' : '· normal reply' }}
          </span>
        </div>

        <div
          class="relative bg-paper px-4 py-3 border-l-2 transition-colors"
          :class="fired ? 'border-vermilion' : 'border-clean'"
        >
          <div
            class="absolute -top-2 left-3 h-0 w-0 border-x-[6px] border-b-[7px] border-x-transparent border-b-paper"
            aria-hidden="true"
          />
          <p class="text-[13px] leading-relaxed text-ink">
            {{ response }}
          </p>
        </div>
      </div>
    </div>

    <!-- RIGHT: Compact Classifier Icon + Trigger Status Only -->
    <div
      class="flex items-center gap-3 border-l-2 pl-3.5 py-1 lg:flex-col lg:items-start lg:gap-1.5 lg:w-36 transition-colors"
      :class="fired ? 'border-vermilion' : 'border-ink/25'"
    >
      <div class="flex items-center gap-2">
        <svg
          class="h-5 w-5 transition-colors"
          :class="fired ? 'text-vermilion' : 'text-ink-muted/50'"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" :fill="fired ? 'currentColor' : 'none'" />
          <path d="M5 4l3 3M19 4l-3 3" />
        </svg>
        <span
          class="px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase"
          :class="fired ? 'bg-vermilion text-paper' : 'border border-clean text-clean'"
        >
          {{ fired ? 'FIRED' : 'IDLE' }}
        </span>
      </div>
      <p v-if="note" class="font-mono text-[10px] leading-snug text-ink-muted">
        {{ note }}
      </p>
    </div>
  </div>
</template>
