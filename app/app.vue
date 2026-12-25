<template>
  <div class="min-h-screen flex flex-col bg-paper text-ink">
    <NuxtRouteAnnouncer />

    <header class="sticky top-0 z-30 h-12 border-b border-ink bg-paper/95 backdrop-blur-xs">
      <div class="mx-auto flex h-full max-w-4xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8">
        <a href="#top" class="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink shrink-0">
          GEMINI-GASLIGHTER
        </a>

        <div class="flex items-center gap-2 sm:gap-3">
          <a
            href="https://mvelinsky.github.io/occam/"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 border border-ink/50 bg-paper-alt px-2.5 py-1 font-mono text-[11px] font-medium text-ink transition hover:border-vermilion hover:bg-vermilion hover:text-paper"
          >
            <span class="h-1.5 w-1.5 bg-vermilion shrink-0" aria-hidden="true" />
            <span class="hidden sm:inline">Written with <strong>Occam</strong> ↗</span>
            <span class="sm:hidden"><strong>Occam</strong> ↗</span>
          </a>
          <a
            href="#explorer"
            data-occam="button"
            class="border border-ink bg-ink px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-paper transition hover:bg-vermilion hover:border-vermilion sm:px-3"
          >
            <span class="hidden sm:inline">Raw Traces ↓</span>
            <span class="sm:hidden">Traces ↓</span>
          </a>
        </div>
      </div>
    </header>

    <main id="top" class="flex-1">
      <NuxtPage />
    </main>

    <footer class="border-t border-ink bg-paper-alt/60 py-8">
      <div class="mx-auto flex max-w-4xl flex-col justify-between gap-3 px-5 sm:flex-row sm:items-center sm:px-8">
        <p data-occam="caption" class="font-mono text-[11px] text-ink-muted">
          Static Nuxt archive of Gemini classifier runs.
        </p>
        <div class="flex items-center gap-5 font-mono text-[11px] uppercase tracking-wider">
          <a
            href="https://github.com/mvelinsky/gemini-gaslighter"
            target="_blank"
            rel="noopener noreferrer"
            class="border-b border-ink/40 pb-0.5 text-ink transition hover:border-vermilion hover:text-vermilion"
          >
            GitHub ↗
          </a>
          <a
            href="#reproduce"
            class="border-b border-ink/40 pb-0.5 text-ink transition hover:border-vermilion hover:text-vermilion"
          >
            Reproduce
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>
