import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import DemoKonten from './DemoKonten.vue'
import DemoTotp from './DemoTotp.vue'

// Bausteine, die in den Seitentexten als eigene Zeile `[[demo-konten]]` bzw. `[[demo-totp]]` stehen (Daten aus dem Seed).
export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('DemoKonten', DemoKonten)
    app.component('DemoTotp', DemoTotp)
  },
} satisfies Theme
