// Wording behind the compliance switches in Aidi OS (back office → Settings → Compliance). When the site is built
// (and in dev), this reads the wording in force from the Aidi app — only that text, never the switched-off one — and:
//   • gives it to the pages as `#site-copy` (wording by id),
//   • sets the page description, keywords and link preview text,
//   • builds /advisors/ and /aidi-ai.js from site-src with the wording swapped in,
//   • leaves the brokerage and crypto agreements out of the legal pages while trading wording is off.
// If the Aidi app can't be reached, the neutral wording in site-src/copy-off.json is used, so nothing switched off
// can slip through. A switch change in Aidi OS starts a new build of this site.
import { defineNuxtModule, addTemplate } from '@nuxt/kit'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

interface Copy { switches: Record<string, boolean>; copy: Record<string, string>; swaps: { match: string; to: string }[] }

export default defineNuxtModule({
  meta: { name: 'site-copy' },
  async setup(_opts, nuxt) {
    const root = nuxt.options.rootDir
    const app = (process.env.NUXT_PUBLIC_APP_URL || 'https://app.joinaidi.com').replace(/\/+$/, '')
    let d: Copy
    try {
      const r = await fetch(app + '/api/public/site-copy?site=joinaidi', { signal: AbortSignal.timeout(15_000) })
      if (!r.ok) throw new Error('HTTP ' + r.status)
      d = await r.json() as Copy
      if (!d || typeof d.copy !== 'object') throw new Error('unexpected answer')
      console.info('[site-copy] wording from ' + app + ': trading ' + (d.switches.trading ? 'on' : 'off') + ', advisory ' + (d.switches.advisory ? 'on' : 'off') + ', yield ' + (d.switches.yield ? 'on' : 'off'))
    } catch (e) {
      console.warn('[site-copy] could not read the wording (' + (e as Error).message + '); using the neutral wording')
      d = JSON.parse(readFileSync(join(root, 'site-src/copy-off.json'), 'utf8')) as Copy
    }
    const copy = d.copy ?? {}, sw = d.switches ?? {}, swaps = d.swaps ?? []

    addTemplate({ filename: 'site-copy.mjs', write: true, getContents: () => 'export default ' + JSON.stringify(copy) })
    nuxt.options.alias['#site-copy'] = join(nuxt.options.buildDir, 'site-copy.mjs')

    const meta = (nuxt.options.app.head.meta ?? []) as { name?: string; property?: string; content?: string }[]
    const set = (k: string, v: string | undefined) => { for (const m of meta) if (m.name === k || m.property === k) m.content = v ?? '' }
    set('description', copy['jn.meta.description']); set('keywords', copy['jn.meta.keywords'])
    set('og:description', copy['jn.meta.social']); set('twitter:description', copy['jn.meta.social'])

    const out = join(root, '.site-copy') // outside .nuxt, which the build clears
    mkdirSync(join(out, 'advisors'), { recursive: true })
    const swap = (t: string) => swaps.reduce((a, x) => a.split(x.match).join(x.to), t)
    const blocks = (t: string) => t.replace(/<!--if:(\w+)-->([\s\S]*?)<!--\/if:\1-->/g, (_m, k: string, b: string) => (sw[k] ? b : ''))
    writeFileSync(join(out, 'advisors/index.html'), swap(blocks(readFileSync(join(root, 'site-src/advisors.html'), 'utf8'))))
    const js = readFileSync(join(root, 'site-src/aidi-ai.js'), 'utf8')
      .replace(/\{\{json:([a-z0-9_.]+)\}\}/g, (_m, id: string) => JSON.stringify(copy[id] ?? ''))
      .replace(/\{\{help:([a-z0-9_.]+):([^}]+)\}\}/g, (_m, id: string, label: string) => (copy[id] ? JSON.stringify([label, copy[id]]) + ', ' : ''))
    writeFileSync(join(out, 'aidi-ai.js'), js)
    nuxt.hook('nitro:config', (c) => {
      c.publicAssets = [...(c.publicAssets ?? []), { dir: out, maxAge: 300 }]
      if (!sw.trading && c.prerender?.routes) c.prerender.routes = c.prerender.routes.filter((r) => !/\/legal\/agreements\/(customer|crypto)$/.test(r))
    })
  }
})
