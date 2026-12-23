<template>
  <div class="min-h-screen flex flex-col bg-zinc-950 text-zinc-100">
    <NuxtRouteAnnouncer />

    <header class="sticky top-0 z-20 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
      <div class="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <NuxtLink to="/" class="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-zinc-100">
          <span class="inline-block h-2 w-2 rounded-full bg-emerald-400" />
          gemini-gaslighter
        </NuxtLink>

        <nav class="flex items-center gap-5 text-sm text-zinc-400">
          <a href="#overview" class="transition hover:text-zinc-100">Overview</a>
          <a href="#mechanism" class="transition hover:text-zinc-100">Mechanism</a>
          <a href="#triggers" class="transition hover:text-zinc-100">Triggers</a>
          <a href="#experiments" class="transition hover:text-zinc-100">Experiments</a>
        </nav>
      </div>
    </header>

    <main class="flex-1">
      <NuxtPage />
    </main>

    <footer class="border-t border-zinc-800/80 py-8 text-center text-xs text-zinc-500">
      <div class="mx-auto max-w-4xl px-6">
        Published as a static Nuxt site on GitHub Pages.
      </div>
    </footer>
  </div>
</template>
