// Absolute URL with site url + app base, as nuxt-schema-org builds its own @ids (e.g. https://ilviso.nl/#identity).
// For hand-written schema.org nodes, so their @ids and references match the generated ones.
export function useAbsoluteUrl() {
  const resolve = createSitePathResolver({ absolute: true, withBase: true })
  return (path: string) => toValue(resolve(path))
}
