import { defineContentConfig, defineCollection, property, z } from '@nuxt/content'

const time = z.string().regex(/^\d\d:\d\d$/, 'Gebruik UU:MM, bijv. 09:30')

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: 'page',
      source: '**/*.md',
      schema: z.object({
        // Type of this page's schema.org WebPage node (app/pages/[...slug].vue).
        // Not called `schemaOrg`: nuxt-schema-org has a build hook on that frontmatter key.
        schemaType: property(z.enum(['WebPage', 'AboutPage', 'ContactPage', 'CollectionPage']).default('WebPage')).editor({
          label: 'Schema.org paginatype',
          description: 'Voor zoekmachines. Laat op WebPage staan, tenzij dit de over-ons-, contact- of overzichtspagina is.',
        }),
        // Replaces Nuxt Content's built-in `seo` (title/description) with typed fields, so Studio shows them as a form.
        // Used by app/pages/[...slug].vue for <title>, meta description/keywords, Open Graph and Twitter tags.
        seo: property(z.object({
          title: property(z.string().optional()).editor({
            label: 'SEO-titel',
            description: 'Titel in Google en bij delen. Max. ± 50 tekens ("| Il Viso" komt erachter). Leeg = paginatitel.',
          }),
          description: property(z.string().optional()).editor({
            label: 'SEO-omschrijving',
            description: 'Tekst onder de titel in Google en bij delen. 120–155 tekens. Leeg = de omschrijving van de pagina.',
            input: 'textarea',
          }),
          image: property(z.string().optional()).editor({
            label: 'Deelafbeelding',
            description: 'Foto bij delen op WhatsApp, Facebook, LinkedIn. Wordt 1200×630 bijgesneden (midden). Leeg = foto van de salon.',
            input: 'media',
          }),
          keywords: property(z.array(z.string()).optional()).editor({
            label: 'Zoekwoorden',
            description: 'Waar deze pagina op gevonden moet worden, bijv. "HIFU Purmerend". 3–6 stuks.',
          }),
        }).default({})).editor({ label: 'SEO' }),
      }),
    }),
    // Business details for the schema.org identity on every page (app/app.vue).
    business: defineCollection({
      type: 'data',
      source: 'business.yml',
      schema: z.object({
        name: z.string(),
        // schema.org / Google business details (app/app.vue). Google lists these as recommended for a local business.
        description: property(z.string()).editor({
          label: 'Omschrijving',
          description: 'Voor zoekmachines: 1 à 2 zinnen over de salon.',
          input: 'textarea',
        }),
        priceRange: property(z.string().max(100)).editor({
          label: 'Prijsklasse',
          description: 'Voor zoekmachines, bijv. €29 – €430 (laagste en hoogste tarief) of €€.',
        }),
        logo: property(z.string()).editor({ label: 'Logo', input: 'media' }),
        image: property(z.string()).editor({
          label: 'Foto van de salon',
          description: 'Voor zoekmachines. Liefst liggend en minstens 1200 px breed.',
          input: 'media',
        }),
        geo: property(z.object({
          latitude: z.number().min(-90).max(90),
          longitude: z.number().min(-180).max(180),
        }).optional()).editor({
          label: 'Coördinaten',
          description: 'Voor Google Maps. In Google Maps: rechtsklik op de salon en klik op de getallen om ze te kopiëren (eerste = latitude, tweede = longitude).',
        }),
        founder: property(z.string().optional()).editor({ label: 'Eigenaar', description: 'Voor zoekmachines: naam van de oprichter/eigenaar.' }),
        telephone: z.string(),
        // WhatsApp number (international, e.g. +31 6 2454 8960). Empty = no WhatsApp buttons on the site.
        whatsapp: property(z.string().optional()).editor({ label: 'WhatsApp-nummer', description: 'Leeg laten als je geen WhatsApp-berichten wilt ontvangen.' }),
        email: z.string().email(),
        // ::trust-bar on treatment pages
        trust: property(z.array(z.object({
          icon: property(z.string()).editor({ input: 'icon' }),
          label: z.string(),
        })).optional()).editor({ label: 'Vertrouwenspunten', description: 'Korte punten onder de intro van behandelpagina\'s, bijv. "Aangesloten bij ANBOS".' }),
        // ::step-tiles without items (homepage "Zo werkt het", treatment pages "Zo verloopt je eerste bezoek")
        visitSteps: property(z.array(z.object({
          title: z.string(),
          text: z.string().optional(),
        })).optional()).editor({ label: 'Stappen eerste bezoek', description: 'Hoe een eerste afspraak verloopt. Staat op de homepage en op elke behandelpagina.' }),
        address: z.object({
          streetAddress: z.string(),
          postalCode: z.string(),
          addressLocality: z.string(),
          addressCountry: z.string(),
        }),
        sameAs: property(z.array(z.string().url())).editor({ label: 'Social media (URL\'s)' }),
        openingHours: property(z.array(z.object({
          dayOfWeek: z.enum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']),
          opens: time,
          closes: time,
        }))).editor({ label: 'Openingstijden', description: 'Eén regel per open dag. Gesloten dagen weglaten.' }),
      }),
    }),
    // Google reviews, copied by hand (no API). ::review-tiles shows the top 3 in the file.
    reviews: defineCollection({
      type: 'data',
      source: 'reviews.yml',
      schema: z.object({
        reviews: property(z.array(z.object({
          name: z.string(),
          rating: z.number().int().min(1).max(5),
          text: property(z.string()).editor({ input: 'textarea' }),
          // Pages this review is about: shown first there, e.g. /alle-behandelingen/medcos-ipl-ontharen
          treatments: property(z.array(z.string()).optional()).editor({
            label: 'Behandelpagina\'s',
            description: 'Pagina\'s waar deze review bovenaan komt, bijv. /alle-behandelingen/hifu-facelifting. Leeg = algemene review.',
          }),
        }))).editor({
          label: 'Reviews',
          description: 'Kopieer de review van Google Maps letterlijk (niet vertalen). De bovenste 3 komen op de site: zet nieuwe reviews bovenaan.',
        }),
      }),
    }),
  },
})
