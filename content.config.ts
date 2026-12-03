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
      }),
    }),
    // Business details for the schema.org identity on every page (app/app.vue).
    business: defineCollection({
      type: 'data',
      source: 'business.yml',
      schema: z.object({
        name: z.string(),
        telephone: z.string(),
        email: z.string().email(),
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
        }))).editor({
          label: 'Reviews',
          description: 'Kopieer de review van Google Maps letterlijk (niet vertalen). De bovenste 3 komen op de site: zet nieuwe reviews bovenaan.',
        }),
      }),
    }),
  },
})
