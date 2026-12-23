<template>
  <div class="min-h-screen flex flex-col bg-paper text-ink">
    <NuxtRouteAnnouncer />

    <header class="sticky top-0 z-30 h-12 border-b border-ink bg-paper/95 backdrop-blur-xs">
      <div class="mx-auto flex h-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <div class="flex items-center gap-3">
          <a href="#top" class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink">
            GEMINI-GASLIGHTER
          </a>
          <span class="hidden h-3 w-px bg-ink/25 sm:inline-block" />
          <span class="hidden font-mono text-[11px] uppercase tracking-wider text-ink-muted sm:inline-block">
            RING-0 CLASSIFIER LAB // DEC 2026
          </span>
        </div>

        <nav class="flex items-center gap-4 sm:gap-6">
          <a
            href="#investigation"
            class="hidden font-mono text-[11px] uppercase tracking-wider text-ink-muted transition hover:text-ink md:inline-block"
          >
            01 Narrative
          </a>
          <a
            href="#explorer"
            data-occam="button"
            class="border border-ink bg-ink px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-paper transition hover:bg-vermilion hover:border-vermilion"
          >
            Jump to Explorer ↓
          </a>
        </nav>
      </div>
    </header>

    <main id="top" class="flex-1">
      <NuxtPage />
    </main>

    <footer class="border-t border-ink bg-paper-alt/60 py-10">
      <div class="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <div class="space-y-1">
          <p class="font-mono text-xs font-semibold uppercase tracking-widest text-ink">
            GEMINI-GASLIGHTER // EMPIRICAL ARCHIVE
          </p>
          <p data-occam="caption" class="font-mono text-[11px] text-ink-muted">
            Zero rounded corners. Zero backend. Static Nuxt build backed by raw API token counts.
          </p>
        </div>
        <div class="flex items-center gap-5 font-mono text-[11px] uppercase tracking-wider">
          <a
            href="https://github.com/mvelinsky/gemini-gaslighter"
            target="_blank"
            rel="noopener noreferrer"
            class="border-b border-ink/40 pb-0.5 text-ink transition hover:border-vermilion hover:text-vermilion"
          >
            GitHub Repo ↗
          </a>
          <a
            href="#reproduce"
            class="border-b border-ink/40 pb-0.5 text-ink transition hover:border-vermilion hover:text-vermilion"
          >
            Reproduce Locally
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>
