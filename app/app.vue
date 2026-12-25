<template>
  <div class="min-h-screen flex flex-col bg-paper text-ink">
    <NuxtRouteAnnouncer />

    <header class="sticky top-0 z-30 h-12 border-b border-ink bg-paper/95 backdrop-blur-xs">
      <div class="mx-auto flex h-full max-w-4xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" class="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink">
          GEMINI-GASLIGHTER
        </a>

        <div class="flex items-center gap-4">
          <a
            href="https://mvelinsky.github.io/occam/"
            target="_blank"
            rel="noopener noreferrer"
            class="hidden font-mono text-[11px] text-ink-muted transition hover:text-vermilion sm:inline-block"
          >
            Written with <span class="border-b border-ink/40 pb-0.5 text-ink">Occam</span> ↗
          </a>
          <a
            href="#explorer"
            data-occam="button"
            class="border border-ink bg-ink px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-paper transition hover:bg-vermilion hover:border-vermilion"
          >
            Raw Traces ↓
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
