<script setup lang="ts">
// A legal page on joinaidi.com/legal — the same design as the app's legal pages: header with the legal links, title
// block, numbered sections with a contents list that follows the reader, and a plain footer. The text comes from the
// Aidi app (/api/public/legal), so it is written once. Body items: a string is a paragraph, an array is a list, and
// { links } is a list of links.
export interface LegalLink { label: string; href: string; note?: string }
export interface LegalSection { id: string; title: string; body: (string | string[] | { links: LegalLink[] })[] }
const props = defineProps<{ kind: string; title: string; updated: string; intro: string; sections: LegalSection[]; contact: string }>()
const active = ref(props.sections[0]?.id ?? '')
const NAV: [string, string, string][] = [['privacy', '/legal/privacy', 'Privacy'], ['terms', '/legal/terms', 'Terms'], ['agreements', '/legal/agreements', 'Agreements'], ['disclosures', '/legal/disclosures', 'Disclosures']]
const isLinks = (b: unknown): b is { links: LegalLink[] } => !!b && typeof b === 'object' && !Array.isArray(b) && 'links' in (b as object)
const ext = (h: string) => /^https?:/i.test(h)
onMounted(() => {
  const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) active.value = e.target.id }, { rootMargin: '-20% 0px -70% 0px' })
  for (const s of props.sections) { const el = document.getElementById(s.id); if (el) io.observe(el) }
  onBeforeUnmount(() => io.disconnect())
})
</script>

<template>
  <div class="lgd-lg">
    <header class="lgd-top"><div class="lgd-in">
      <a href="/" class="lgd-brand" aria-label="Aidi home"><img src="/site/aidi-wordmark.svg" alt="Aidi"></a>
      <nav><a v-for="[k, h, l] in NAV" :key="k" :href="h" :class="{ on: kind === k || kind.startsWith(k + ':') }">{{ l }}</a><a href="/" class="lgd-bk">joinaidi.com</a></nav>
    </div></header>
    <div class="lgd-hero"><div class="lgd-in">
      <p class="lgd-eb">Legal</p><h1>{{ title }}</h1><p class="lgd-up">Last updated {{ updated }}</p><p class="lgd-lead">{{ intro }}</p>
    </div></div>
    <div class="lgd-in lgd-body">
      <aside><p class="lgd-ct">Contents</p><a v-for="(s, i) in sections" :key="s.id" :href="'#' + s.id" :class="{ on: active === s.id }"><span>{{ i + 1 }}</span>{{ s.title }}</a></aside>
      <article>
        <section v-for="(s, i) in sections" :id="s.id" :key="s.id">
          <h2><span>{{ i + 1 }}.</span>{{ s.title }}</h2>
          <template v-for="(b, j) in s.body" :key="j">
            <ul v-if="isLinks(b)" class="lgd-lks"><li v-for="(l, k) in b.links" :key="k"><a :href="l.href" :target="ext(l.href) ? '_blank' : undefined" :rel="ext(l.href) ? 'noopener' : undefined">{{ l.label }}{{ ext(l.href) ? ' ↗' : '' }}</a><span v-if="l.note">{{ l.note }}</span></li></ul>
            <ul v-else-if="Array.isArray(b)"><li v-for="(li, k) in b" :key="k">{{ li }}</li></ul>
            <p v-else>{{ b }}</p>
          </template>
        </section>
        <div class="lgd-ask"><b>Questions?</b><span>Write to <a :href="'mailto:' + contact">{{ contact }}</a>.</span></div>
      </article>
    </div>
    <footer class="lgd-ft"><div class="lgd-in">
      <span>© {{ new Date().getFullYear() }} Aidi</span>
      <nav><a href="/legal/privacy">Privacy policy</a><a href="/legal/terms">Terms of use</a><a href="/legal/agreements">Agreements</a><a href="/legal/disclosures">Disclosures</a><a href="/">joinaidi.com</a></nav>
    </div></footer>
  </div>
</template>

<style scoped>
.lgd-lg { --c-navy: #0c1a2e; --c-blue-deep: #1c547d; --c-ink: #0f1115; --c-ink-soft: #3d4148; --c-muted: #6e737b; --c-rule: rgba(15,17,21,.07); --c-rule-strong: rgba(15,17,21,.16);
  background: #fff; min-height: 100vh; color: var(--c-ink-soft); font-family: "Instrument Sans", system-ui, -apple-system, "Segoe UI", sans-serif; }
.lgd-in { max-width: 1120px; margin: 0 auto; padding: 0 32px; }
.lgd-top { border-bottom: 1px solid var(--c-rule); position: sticky; top: 0; background: #fff; z-index: 5; } .lgd-top .lgd-in { display: flex; align-items: center; justify-content: space-between; height: 68px; }
.lgd-brand { display: flex; text-decoration: none; color: var(--c-navy); } .lgd-brand img { height: 26px; }
.lgd-top nav { display: flex; gap: 26px; align-items: center; font-size: 14.5px; } .lgd-top nav a { text-decoration: none; color: var(--c-muted); } .lgd-top nav a:hover, .lgd-top nav a.on { color: var(--c-navy); } .lgd-top nav a.on { font-weight: 600; }
.lgd-top .lgd-bk { border: 1px solid var(--c-rule-strong); padding: 7px 14px; color: var(--c-ink) !important; }
.lgd-hero { background: #f6f7f9; border-bottom: 1px solid var(--c-rule); } .lgd-hero .lgd-in { padding-top: 64px; padding-bottom: 52px; }
.lgd-eb { margin: 0 0 12px; font-size: 13px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--c-muted); }
.lgd-hero h1 { font-family: inherit; font-weight: 600; font-size: clamp(36px, 5vw, 56px); line-height: 1.04; letter-spacing: -.035em; margin: 0 0 12px; color: var(--c-navy); }
.lgd-up { margin: 0 0 22px; font-size: 14px; color: var(--c-muted); } .lgd-lead { margin: 0; max-width: 720px; font-size: 18px; line-height: 1.6; color: var(--c-ink-soft); }
.lgd-body { display: grid; grid-template-columns: 250px minmax(0, 1fr); gap: 64px; padding-top: 48px; padding-bottom: 80px; }
aside { position: sticky; top: 92px; align-self: start; display: flex; flex-direction: column; max-height: calc(100vh - 120px); overflow-y: auto; }
.lgd-ct { margin: 0 0 10px; font-size: 12px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--c-muted); }
aside a { display: flex; gap: 10px; padding: 7px 0 7px 12px; border-left: 2px solid var(--c-rule); font-size: 14px; color: var(--c-muted); text-decoration: none; line-height: 1.35; }
aside a span { font-variant-numeric: tabular-nums; min-width: 16px; } aside a:hover { color: var(--c-ink); } aside a.on { color: var(--c-navy); border-left-color: var(--c-navy); font-weight: 500; }
article { max-width: 740px; }
section { padding: 0 0 34px; margin-bottom: 34px; border-bottom: 1px solid var(--c-rule); scroll-margin-top: 92px; } section:last-of-type { border-bottom: 0; }
h2 { font-family: inherit; font-weight: 600; font-size: 22px; letter-spacing: -.02em; margin: 0 0 14px; color: var(--c-navy); display: flex; gap: 10px; } h2 span { color: var(--c-muted); font-weight: 500; }
p, li { font-size: 16px; line-height: 1.7; } p { margin: 0 0 14px; } ul { margin: 0 0 14px; padding-left: 20px; } li { margin-bottom: 6px; } li::marker { color: var(--c-muted); }
a { color: var(--c-blue-deep); }
.lgd-lks { list-style: none; padding: 0; } .lgd-lks li { display: flex; flex-direction: column; padding: 12px 0; margin: 0; border-top: 1px solid var(--c-rule); } .lgd-lks li:first-child { border-top: 0; padding-top: 4px; }
.lgd-lks a { font-weight: 500; text-decoration: none; } .lgd-lks a:hover { text-decoration: underline; } .lgd-lks span { font-size: 14.5px; color: var(--c-muted); line-height: 1.5; }
.lgd-ask { display: flex; flex-direction: column; gap: 4px; border: 1px solid var(--c-rule); padding: 20px 22px; font-size: 15px; } .lgd-ask b { color: var(--c-navy); }
.lgd-ft { border-top: 1px solid var(--c-rule); } .lgd-ft .lgd-in { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; padding-top: 22px; padding-bottom: 22px; font-size: 13.5px; color: var(--c-muted); }
.lgd-ft nav { display: flex; gap: 22px; flex-wrap: wrap; } .lgd-ft a { color: var(--c-muted); text-decoration: none; } .lgd-ft a:hover { color: var(--c-ink); }
@media (max-width: 860px) { .lgd-body { grid-template-columns: 1fr; gap: 0; } aside { display: none; } .lgd-in { padding: 0 20px; } .lgd-top nav { gap: 16px; } .lgd-top .lgd-bk { display: none; } }
@media print { .lgd-top, aside, .lgd-ft { display: none; } .lgd-body { display: block; } }
</style>
