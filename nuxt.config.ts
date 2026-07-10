// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  css: ['~/assets/css/main.css'],
  devtools: { enabled: true },
  modules: ['@nuxtjs/i18n'],
  i18n: {
    locales: [
      { code: 'en', language: 'en-US', file: 'en.json', name: 'English' },
      { code: 'uk', language: 'uk-UA', file: 'uk.json', name: 'Українська' }
    ],
    langDir: 'i18n/locales/',
    lazy: true,
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
  }
})
