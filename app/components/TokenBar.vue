<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    counted: number
    actual: number
    delta: number
    thoughts?: number | null
    compact?: boolean
  }>(),
  {
    thoughts: null,
    compact: false,
  },
)

const fired = computed(() => props.delta >= 50)
const maxVal = computed(() => Math.max(props.actual, props.counted, 1))
const basePct = computed(() => Math.min(100, Math.round((props.counted / maxVal.value) * 100)))
const deltaPct = computed(() => (fired.value ? Math.max(100 - basePct.value, 0) : 0))
</script>

<template>
  <div :class="compact ? 'space-y-1.5' : 'space-y-2.5'">
    <div class="flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs">
      <div class="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span class="text-ink-muted">
          COUNTED <strong class="text-ink">{{ counted }}</strong>
        </span>
        <span class="text-ink-muted">
          ACTUAL <strong class="text-ink">{{ actual }}</strong>
        </span>
        <span v-if="thoughts !== null && thoughts !== undefined" class="text-ink-muted">
          THOUGHTS <strong class="text-ink">{{ thoughts }}</strong>
        </span>
      </div>

      <span
        class="px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider"
        :class="
          fired
            ? 'bg-vermilion text-paper'
            : 'border border-clean text-clean'
        "
      >
        {{ delta >= 0 ? `+${delta}` : delta }} {{ fired ? 'RING-0 FIRED' : 'CLEAN' }}
      </span>
    </div>

    <div class="flex h-3 w-full border border-ink bg-paper-alt overflow-hidden">
      <div
        class="h-full bg-ink transition-all duration-500"
        :style="{ width: `${basePct}%` }"
        :title="`Counted prompt tokens: ${counted}`"
      />
      <div
        v-if="fired"
        class="h-full bg-vermilion transition-all duration-500"
        :style="{ width: `${deltaPct}%` }"
        :title="`Hidden Ring-0 injection: +${delta} tokens`"
      />
    </div>

    <div v-if="!compact" class="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-ink-muted">
      <span data-occam="kpi">Client prompt + wrapper ({{ counted }} tok)</span>
      <span v-if="fired" data-occam="kpi" class="text-vermilion font-medium">Ring-0 injection (+{{ delta }} tok)</span>
      <span v-else data-occam="badge" class="text-clean">0 Ring-0 tokens</span>
    </div>
  </div>
</template>
