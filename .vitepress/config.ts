import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'

// Sprachumschalter: eigene useLangs-Implementierung (lokalisierte Slugs), siehe .vitepress/theme-overrides/langs.ts
const langsOverride = fileURLToPath(new URL('./theme-overrides/langs.ts', import.meta.url))

export default defineConfig({
  title: 'eMatChef Hilfe',
  description:
    'Öffentliche Hilfe zu eMatChef: Materialverwaltung für Vereine und Vermietungen.',
  cleanUrls: true,
  vite: {
    resolve: {
      alias: [{ find: /^\.{1,2}\/composables\/langs(\.js)?$/, replacement: langsOverride }],
    },
  },
  lastUpdated: true,
  srcExclude: ['README.md'],
  sitemap: {
    hostname: 'https://docs.ematchef.ch',
    // Testumgebung enthält öffentliche Testdaten (Demo-Konten): nicht in der Sitemap, Seite selbst ist noindex.
    transformItems: (items) =>
      items.filter((item) => !/\/(entwicklung|development|developpement|sviluppo)\//.test(item.url)),
  },
  head: [['meta', { name: 'robots', content: 'index, follow' }]],
  themeConfig: {
    search: { provider: 'local' },
    socialLinks: [],
  },
  locales: {
    de: {
      label: 'Deutsch',
      lang: 'de-CH',
      link: '/de/',
      title: 'eMatChef Hilfe',
      description:
        'Öffentliche Hilfe zu eMatChef: Materialverwaltung für Vereine und Vermietungen.',
      themeConfig: {
        siteTitle: 'eMatChef Hilfe',
        nav: [
          {
            text: 'Anleitung',
            items: [
              { text: 'Hilfe', link: '/de/hilfe/aktivitaet-anlegen' },
              { text: 'Entwicklung', items: [{ text: 'Testumgebung', link: '/de/entwicklung/testumgebung' }, { text: 'Demo-Seed', link: '/de/entwicklung/demo-seed' }, { text: 'Grossanlass: Materialverfügbarkeit', link: '/de/entwicklung/grossanlass-materialfluss' }, { text: 'Grossanlass: Ersteinrichtung', link: '/de/entwicklung/grossanlass-einrichtung' }] },
            ],
          },
          { text: 'App', link: 'https://app.ematchef.ch' },
          { text: 'Website', link: 'https://ematchef.ch' },
        ],
        sidebar: [
          {
            text: 'Erste Schritte',
            items: [
              { text: 'Was ist eMatChef?', link: '/de/' },
              { text: 'Touren und Hilfe', link: '/de/hilfe/tours-und-hilfe' },
            ],
          },
          {
            text: 'Anleitungen',
            items: [
              { text: 'Aktivität anlegen', link: '/de/hilfe/aktivitaet-anlegen' },
              { text: 'Externe Ausleihe', link: '/de/hilfe/externe-ausleihe' },
            ],
          },
          {
            text: 'Entwicklung',
            items: [{ text: 'Testumgebung', link: '/de/entwicklung/testumgebung' }, { text: 'Demo-Seed', link: '/de/entwicklung/demo-seed' }, { text: 'Grossanlass: Materialverfügbarkeit', link: '/de/entwicklung/grossanlass-materialfluss' }, { text: 'Grossanlass: Ersteinrichtung', link: '/de/entwicklung/grossanlass-einrichtung' }, { text: 'Grossanlass: Beschaffung', link: '/de/entwicklung/grossanlass-beschaffung' }],
          },
        ],
        outline: { label: 'Auf dieser Seite' },
        docFooter: { prev: 'Zurück', next: 'Weiter' },
        returnToTopLabel: 'Nach oben',
        sidebarMenuLabel: 'Menü',
        darkModeSwitchLabel: 'Darstellung',
        footer: {
          message: 'Touren bleiben in der App. Diese Seiten sind die öffentliche Hilfe.',
        },
      },
    },
    en: {
      label: 'English',
      lang: 'en',
      link: '/en/',
      title: 'eMatChef Help',
      description: 'Public help for eMatChef: inventory for clubs and rental teams.',
      themeConfig: {
        siteTitle: 'eMatChef Help',
        nav: [
          {
            text: 'Guides',
            items: [
              { text: 'Help', link: '/en/help/create-activity' },
              { text: 'Development', items: [{ text: 'Test environment', link: '/en/development/test-environment' }, { text: 'Demo seed', link: '/en/development/demo-seed' }, { text: 'Large event: material availability', link: '/en/development/grossanlass-material-availability' }, { text: 'Large event: initial setup', link: '/en/development/grossanlass-setup' }] },
            ],
          },
          { text: 'App', link: 'https://app.ematchef.ch' },
          { text: 'Website', link: 'https://ematchef.ch' },
        ],
        sidebar: [
          {
            text: 'Getting started',
            items: [
              { text: 'What is eMatChef?', link: '/en/' },
              { text: 'Tours and help', link: '/en/help/tours-and-help' },
            ],
          },
          {
            text: 'Guides',
            items: [
              { text: 'Create an activity', link: '/en/help/create-activity' },
              { text: 'External loan', link: '/en/help/external-loan' },
            ],
          },
          {
            text: 'Development',
            items: [{ text: 'Test environment', link: '/en/development/test-environment' }, { text: 'Demo seed', link: '/en/development/demo-seed' }, { text: 'Large event: material availability', link: '/en/development/grossanlass-material-availability' }, { text: 'Large event: initial setup', link: '/en/development/grossanlass-setup' }],
          },
        ],
        outline: { label: 'On this page' },
        footer: {
          message: 'In-app tours stay in the app. These pages are the public help.',
        },
      },
    },
    fr: {
      label: 'Français',
      lang: 'fr',
      link: '/fr/',
      title: 'Aide eMatChef',
      description:
        'Aide publique pour eMatChef : matériel pour associations et locations.',
      themeConfig: {
        siteTitle: 'Aide eMatChef',
        nav: [
          {
            text: 'Guide',
            items: [
              { text: 'Aide', link: '/fr/aide/creer-une-activite' },
              { text: 'Développement', items: [{ text: 'Environnement de test', link: '/fr/developpement/environnement-de-test' }, { text: 'Seed de démo', link: '/fr/developpement/seed-demo' }, { text: 'Grand événement : disponibilité du matériel', link: '/fr/developpement/grossanlass-disponibilite-materiel' }, { text: 'Grand événement : configuration initiale', link: '/fr/developpement/grossanlass-configuration' }] },
            ],
          },
          { text: 'App', link: 'https://app.ematchef.ch' },
          { text: 'Site', link: 'https://ematchef.ch' },
        ],
        sidebar: [
          {
            text: 'Premiers pas',
            items: [
              { text: 'Qu’est-ce qu’eMatChef ?', link: '/fr/' },
              { text: 'Visites et aide', link: '/fr/aide/visites-et-aide' },
            ],
          },
          {
            text: 'Guides',
            items: [
              { text: 'Créer une activité', link: '/fr/aide/creer-une-activite' },
              { text: 'Prêt externe', link: '/fr/aide/pret-externe' },
            ],
          },
          {
            text: 'Développement',
            items: [{ text: 'Environnement de test', link: '/fr/developpement/environnement-de-test' }, { text: 'Seed de démo', link: '/fr/developpement/seed-demo' }, { text: 'Grand événement : disponibilité du matériel', link: '/fr/developpement/grossanlass-disponibilite-materiel' }, { text: 'Grand événement : configuration initiale', link: '/fr/developpement/grossanlass-configuration' }],
          },
        ],
        outline: { label: 'Sur cette page' },
        docFooter: { prev: 'Précédent', next: 'Suivant' },
        returnToTopLabel: 'Haut de page',
        sidebarMenuLabel: 'Menu',
        darkModeSwitchLabel: 'Apparence',
        footer: {
          message: 'Les visites guidées restent dans l’app. Ces pages sont l’aide publique.',
        },
      },
    },
    it: {
      label: 'Italiano',
      lang: 'it',
      link: '/it/',
      title: 'Guida eMatChef',
      description:
        'Guida pubblica a eMatChef: materiale per associazioni e noleggi.',
      themeConfig: {
        siteTitle: 'Guida eMatChef',
        nav: [
          {
            text: 'Guida',
            items: [
              { text: 'Guida', link: '/it/aiuto/crea-attivita' },
              { text: 'Sviluppo', items: [{ text: 'Ambiente di test', link: '/it/sviluppo/ambiente-di-test' }, { text: 'Seed demo', link: '/it/sviluppo/seed-demo' }, { text: 'Grande evento: disponibilità del materiale', link: '/it/sviluppo/grossanlass-disponibilita-materiale' }, { text: 'Grande evento: configurazione iniziale', link: '/it/sviluppo/grossanlass-configurazione' }] },
            ],
          },
          { text: 'App', link: 'https://app.ematchef.ch' },
          { text: 'Sito', link: 'https://ematchef.ch' },
        ],
        sidebar: [
          {
            text: 'Per iniziare',
            items: [
              { text: 'Che cos’è eMatChef?', link: '/it/' },
              { text: 'Tour e guida', link: '/it/aiuto/tour-e-guida' },
            ],
          },
          {
            text: 'Istruzioni',
            items: [
              { text: 'Creare un’attività', link: '/it/aiuto/crea-attivita' },
              { text: 'Prestito esterno', link: '/it/aiuto/prestito-esterno' },
            ],
          },
          {
            text: 'Sviluppo',
            items: [{ text: 'Ambiente di test', link: '/it/sviluppo/ambiente-di-test' }, { text: 'Seed demo', link: '/it/sviluppo/seed-demo' }, { text: 'Grande evento: disponibilità del materiale', link: '/it/sviluppo/grossanlass-disponibilita-materiale' }, { text: 'Grande evento: configurazione iniziale', link: '/it/sviluppo/grossanlass-configurazione' }],
          },
        ],
        outline: { label: 'In questa pagina' },
        docFooter: { prev: 'Indietro', next: 'Avanti' },
        returnToTopLabel: 'Torna su',
        sidebarMenuLabel: 'Menu',
        darkModeSwitchLabel: 'Aspetto',
        footer: {
          message: 'I tour restano nell’app. Queste pagine sono la guida pubblica.',
        },
      },
    },
  },
})
