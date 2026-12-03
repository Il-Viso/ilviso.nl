// The treatment hub pages: shared by the header dropdown and the footer.
// The 12 individual treatments are not listed here: the footer queries them from content/alle-behandelingen/.
export const hubPages = [
  { label: 'Huidverjonging en anti-aging', description: 'Tegen rimpels en huidveroudering', icon: 'i-lucide-sparkles', to: '/huidverjonging-en-anti-aging' },
  { label: 'Huidverbetering', description: 'Bij acné, couperose en pigmentvlekken', icon: 'i-lucide-scan-face', to: '/huidverbetering' },
  { label: 'Permanente ontharing', description: 'Definitief glad met IPL SHR', icon: 'i-lucide-zap', to: '/permanente-ontharing' },
  { label: 'Medcos IPL SHR', description: 'Alle behandelingen met deze techniek', icon: 'i-lucide-lightbulb', to: '/medcos-ipl-shr' },
  { label: 'Alle behandelingen', description: 'Het volledige overzicht', icon: 'i-lucide-layout-grid', to: '/alle-behandelingen' },
]
