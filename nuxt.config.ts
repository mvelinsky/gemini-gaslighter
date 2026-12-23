import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-23',
  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    head: {
      htmlAttrs: {
        lang: 'en',
        class: 'dark',
      },
      title: 'Gemini Gaslighter — Classifier #2 Research Notes',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Experimental findings on Gemini Classifier #2, 160-token grounding injections, and minimal trigger sequences.',
        },
      ],
    },
  },

  nitro: {
    preset: 'github_pages',
  },
})
