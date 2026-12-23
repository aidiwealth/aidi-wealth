// The static pages in public/ (like /advisors/) are copied as they are, so the Brandfetch client ID that Nuxt pages
// read from runtime config is filled into them here, after generate. Without an ID the pages show plain icons.
import fs from 'node:fs'
const id = process.env.NUXT_PUBLIC_BRANDFETCH_CLIENT_ID ?? ''
for (const f of ['.output/public/advisors/index.html']) {
  if (!fs.existsSync(f)) continue
  fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replaceAll('__BRANDFETCH_ID__', id.replace(/[^A-Za-z0-9_-]/g, '')))
  console.log('[brandfetch] ' + f + (id ? ' filled' : ' left without an ID (plain icons)'))
}
