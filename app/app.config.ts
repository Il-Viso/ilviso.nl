// Il Viso theme: color scales defined in app/assets/css/main.css
export default defineAppConfig({
  ui: {
    colors: {
      primary: 'viso',
      secondary: 'accent',
      neutral: 'neutral',
    },
    prose: {
      // Subheadings in page text: script font (main.css), as on the old site's ontharing page
      h2: { slots: { base: 'text-3xl sm:text-4xl font-normal mt-10 mb-2 first:mt-0' } },
      // Old site: h3 is Roboto regular, ~32px
      h3: { slots: { base: 'text-2xl sm:text-3xl font-normal first:mt-0' } },
    },
  },
})
