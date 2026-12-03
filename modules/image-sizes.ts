import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { defineNuxtModule } from 'nuxt/kit'

// Width/height of every image in public/images, read at build time, as appConfig.imageSizes ({ '/images/x.jpg': [w, h] }).
// Lets image-grid tiles set width/height (no layout shift, no Lighthouse "unsized images") while keeping each photo's
// own aspect ratio, so editors never have to type sizes.
// ponytail: header parser for JPEG/PNG/WebP only, ignores EXIF rotation; read at startup, so a new image needs a
// dev server restart (a production build always reads fresh).
export function imageSize(buf: Buffer): [number, number] | undefined {
  if (buf.readUInt16BE(0) === 0xFFD8) { // JPEG: find the SOF segment
    for (let i = 2; i + 9 < buf.length; i += 2 + buf.readUInt16BE(i + 2)) {
      const marker = buf[i + 1]!
      if (marker >= 0xC0 && marker <= 0xCF && ![0xC4, 0xC8, 0xCC].includes(marker))
        return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)]
    }
  }
  if (buf.toString('ascii', 1, 4) === 'PNG') return [buf.readUInt32BE(16), buf.readUInt32BE(20)]
  if (buf.toString('ascii', 8, 12) === 'WEBP') {
    const chunk = buf.toString('ascii', 12, 16)
    if (chunk === 'VP8 ') return [buf.readUInt16LE(26) & 0x3FFF, buf.readUInt16LE(28) & 0x3FFF]
    if (chunk === 'VP8L') {
      const b = buf.readUInt32LE(21)
      return [(b & 0x3FFF) + 1, ((b >> 14) & 0x3FFF) + 1]
    }
    if (chunk === 'VP8X') return [buf.readUIntLE(24, 3) + 1, buf.readUIntLE(27, 3) + 1]
  }
}

export default defineNuxtModule({
  meta: { name: 'image-sizes' },
  async setup(_, nuxt) {
    const dir = join(nuxt.options.rootDir, 'public')
    const sizes: Record<string, [number, number]> = {}
    for (const file of await readdir(join(dir, 'images'), { recursive: true })) {
      const size = imageSize(await readFile(join(dir, 'images', file)).catch(() => Buffer.alloc(32)))
      if (size) sizes[`/images/${file}`] = size
    }
    nuxt.options.appConfig.imageSizes = sizes
  },
})
