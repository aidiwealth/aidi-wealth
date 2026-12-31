<script setup lang="ts">
// joinaidi.com/legal — terms, privacy, disclosures (Aidi and Aidi Business) and every agreement, in one place for
// Aidi, Aidi Business and advisors. The text comes from the Aidi app, read when the site is built and again in the
// browser, so changes made in the app show here.
import type { LegalSection } from '~/components/LegalDoc.vue'
definePageMeta({ layout: false })
const route = useRoute()
const parts = computed(() => ([] as string[]).concat(route.params.doc ?? []).filter(Boolean))
// /legal/terms → terms; /legal/disclosures/business → disclosures-business; /legal/agreements/terms_us → terms_us.
const doc = computed(() => { const p = parts.value; if (!p.length) return 'terms'; if (p[0] === 'disclosures' && p[1] === 'business') return 'disclosures-business'; if (p[0] === 'agreements' && p[1]) return p[1]; return p[0]! })
const kind = computed(() => (parts.value[0] === 'agreements' && parts.value[1] ? 'agreements:' + parts.value[1] : parts.value[0] ?? 'terms'))
const api = String(useRuntimeConfig().public.appUrl || 'https://app.joinaidi.com')
interface Page { title: string; updated: string; intro: string; contact: string; sections: LegalSection[] }
// Only a real legal document is used: if the app isn't serving it yet (or sends an error or a page), the build still
// passes and the browser fills the text in once it is.
const ok = (r: unknown): Page | null => { const x = r as Page | null; return x && typeof x === 'object' && typeof x.title === 'string' && Array.isArray(x.sections) ? x : null }
const { data, refresh } = await useFetch<Page | null>(() => api + '/api/public/legal/' + doc.value, { key: 'legal-' + doc.value, transform: ok, default: () => null })
// After hydration (not in onMounted, where Nuxt would hand back the copy saved at build time), so the page always
// shows the app's current text, such as partners switched on after the site was built.
onNuxtReady(() => { refresh() })
useHead({ title: () => (data.value?.title ?? 'Legal') + ' · Aidi', link: [{ rel: 'canonical', href: 'https://joinaidi.com' + route.path.replace(/\/$/, '') }] })
</script>
<template>
  <LegalDoc v-if="data" :key="doc + data.sections.length" :kind="kind" :title="data.title" :updated="data.updated" :intro="data.intro" :sections="data.sections" :contact="data.contact" />
  <div v-else class="ld"><p>Loading…</p><p><a href="/">joinaidi.com</a></p></div>
</template>
<style scoped>
.ld { min-height: 60vh; display: grid; place-content: center; text-align: center; font-family: "Instrument Sans", system-ui, sans-serif; color: #6e737b; }
</style>
