const title = 'Mango Software: Practical AI consulting'
const description = 'Practical AI consulting. No tech team required. We learn how your business runs, find where AI would actually help, and build it with your team.'
const url = 'https://mangosoft.co'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/image',
    '@nuxtjs/color-mode',
  ],

  colorMode: {
    classSuffix: '',
    preference: 'dark',
    fallback: 'dark',
  },

  // The module only looks for assets/css/tailwind.css by default, so main.css
  // is silently skipped unless it is named here.
  tailwindcss: {
    cssPath: '~/assets/css/main.css',
  },

  app: {
    head: {
      title,
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'description', content: description },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'robots', content: 'index, follow' },

        // Open Graph
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Mango Software' },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:url', content: url },
        { property: 'og:image', content: `${url}/og-image.png` },
        { property: 'og:locale', content: 'en_US' },

        // Twitter Card
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
        { name: 'twitter:image', content: `${url}/og-image.png` },

        // The site has its own dark mode; Dark Reader recolors the buttons unreadably
        { name: 'darkreader-lock', content: 'true' },
        { name: 'theme-color', content: '#F77F00' },
        { name: 'apple-mobile-web-app-title', content: 'Mango Software' },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico?v=2', sizes: '48x48' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'canonical', href: url },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap' },
      ],
      script: [
        // Google Analytics
        {
          src: 'https://www.googletagmanager.com/gtag/js?id=G-Z8K1KDWS00',
          async: true,
        },
        {
          innerHTML: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-Z8K1KDWS00');`,
        },
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'ProfessionalService',
                '@id': `${url}/#business`,
                name: 'Mango Software',
                legalName: 'Mango Software LLC',
                description,
                url,
                logo: `${url}/mango-logo.png`,
                image: `${url}/og-image.png`,
                email: 'derek@mangosoft.co',
                founder: { '@id': `${url}/#derek` },
                address: {
                  '@type': 'PostalAddress',
                  addressLocality: 'Hillsboro',
                  addressRegion: 'OR',
                  addressCountry: 'US',
                },
              },
              {
                '@type': 'Person',
                '@id': `${url}/#derek`,
                name: 'Derek Kaneshiro',
                jobTitle: 'Founder',
                worksFor: { '@id': `${url}/#business` },
                sameAs: [
                  'https://www.linkedin.com/in/dkanes/',
                  'https://github.com/kaneshir',
                ],
              },
              {
                '@type': 'WebSite',
                '@id': `${url}/#website`,
                url,
                name: 'Mango Software',
                publisher: { '@id': `${url}/#business` },
              },
            ],
          }),
        },
      ],
    },
  },
})
