<template>
  <div>
    <TheNav />
    <main class="ab">
      <!-- 1. Headline, then a wide film with live cards (the Aidi Business hero, in joinaidi.com type). -->
      <section class="ab-w ab-hero">
        <span class="ab-ey">About Aidi</span>
        <h1>Built by operators,<br><em>for people and companies.</em></h1>
        <p class="ab-lead">Aidi helps people invest, hold money and plan. Aidi Business gives companies an AI operating system. Both come from The Aidi Group.</p>
        <div class="ab-stage">
          <div class="ab-film">
            <video autoplay muted loop playsinline preload="metadata"><source src="https://pub-f138f42d66b748108ebf7432c7314665.r2.dev/iStock-1702872444.mp4" type="video/mp4"></video>
            <i class="t" /><i class="s" />
          </div>
          <div class="ab-fc a" aria-hidden="true"><span>Portfolio</span><b>$248,910</b><em class="up">▲ 12.4% this year</em></div>
          <div class="ab-fc b" aria-hidden="true"><span>Aidi Money</span><b>USD · USDC · ₦</b><em>Convert in minutes</em></div>
          <div class="ab-fc c" aria-hidden="true"><span>Aidi Business</span><b>Runway 21 mo</b><em>Investor update ready</em></div>
        </div>
      </section>

      <!-- 2. Why, in three lightweight points under the film. -->
      <section class="ab-w ab-why" aria-label="Why we built Aidi">
        <div><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.3 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.3-3.5-8.5s1.1-6.1 3.5-8.5Z" /></svg><b>Lagos to San Jose</b><span>One account, both sides.</span></div>
        <div><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 19 6.5v5c0 4.3-2.9 7.6-7 9-4.1-1.4-7-4.7-7-9v-5l7-3Z" /><path d="m9 12 2 2 4-4" /></svg><b>Family-office tools</b><span>Without the minimums.</span></div>
        <div><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2" /><circle cx="12" cy="12" r="2.5" /></svg><b>A back office with AI</b><span>Numbers, raise and paperwork, current.</span></div>
      </section>

      <!-- 3. What Aidi does: a bento with small live graphics. -->
      <section class="ab-w ab-sec">
        <span class="ab-ey">What we build</span>
        <h2 class="ab-h2">Everything in <em>one place.</em></h2>
        <div class="ab-bento">
          <a class="bt b1" href="https://app.joinaidi.com/aidi">
            <span class="k">Trading</span><h3>US stocks, ETFs and digital assets.</h3>
            <div class="pf"><div v-for="r in rows" :key="r[0]" class="r"><i :style="{ background: r[3] }" /><b>{{ r[0] }}</b><span>{{ r[1] }}</span><em :class="{ dn: r[2].startsWith('−') }">{{ r[2] }}</em></div></div>
          </a>
          <a class="bt b2 dk" href="https://app.joinaidi.com/aidi">
            <span class="k">Aidi Money</span><h3>Dollars, stablecoins and naira.</h3>
            <div class="sw"><span class="c u">$<small>USD</small></span><span class="ar"><i class="r">→</i><i class="l">←</i></span><span class="cy"><span class="c k1">◎<small>USDC</small></span><span class="c k2">₮<small>USDT</small></span><span class="c k3">₦<small>NGN</small></span></span></div>
          </a>
          <a class="bt b3" href="https://app.joinaidi.com/aidi">
            <span class="k">Your plan</span><h3>Built with AI, checked by an adviser.</h3>
            <ul class="cl"><li class="ok">Emergency fund</li><li class="ok">Retirement on track</li><li class="nx">Children's education</li></ul>
          </a>
          <a class="bt b4" href="https://app.joinaidi.com/aidi">
            <span class="k">Accounts elsewhere</span><h3>Banks and brokerages in one view.</h3>
            <div class="ln">
              <div v-for="a in linked" :key="a.name" class="lt">
                <span class="lo"><img v-if="logo(a.domain) && !bad[a.name]" :src="logo(a.domain)!" :alt="a.name + ' logo'" loading="lazy" @error="bad[a.name] = true"></span>
                <span class="lx"><b>{{ a.name }}</b><em>{{ a.kind }}</em></span>
                <span class="lv"><b>{{ a.value }}</b><em>Synced</em></span>
              </div>
            </div>
          </a>
          <a class="bt b5 bz" href="https://business.joinaidi.com/" target="_blank" rel="noopener">
            <span class="k">Aidi Business ↗</span><h3>An AI operating system for companies.</h3>
            <svg viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true"><path class="ar" d="M0 79 C30 74 50 64 80 60 S130 48 160 44 S210 32 240 26 S280 16 300 10 L300 80 L0 80Z" /><path class="lnp" d="M0 79 C30 74 50 64 80 60 S130 48 160 44 S210 32 240 26 S280 16 300 10" /></svg>
            <span class="st">MRR <b>$84.2k</b> · Runway <b>21 mo</b></span>
          </a>
        </div>
      </section>

      <!-- 4. Close: as on business.joinaidi.com, a centred line and two buttons. -->
      <section class="ab-w ab-close">
        <h2>Start with Aidi.<br><em>Your money, without borders.</em></h2>
        <div class="acts">
          <a class="b1" href="https://app.joinaidi.com/aidi">Let's begin</a>
          <a class="b2" href="https://cal.com/joinaidi/30min" target="_blank" rel="noopener">Talk to us</a>
        </div>
      </section>
    </main>
    <!-- Footer: the Aidi Business footer's lower half, for Aidi. -->
    <footer class="ab-ft"><div class="ab-w">
      <div class="fr"><a href="/" aria-label="Aidi home"><img src="/aidi-wordmark.svg" alt="Aidi"></a>
        <div class="soc"><a href="https://x.com/theaidigroup" target="_blank" rel="noopener" aria-label="Aidi on X"><svg viewBox="0 0 24 24"><path d="M17.8 3h3.1l-6.8 7.8 8 10.2h-6.3l-4.9-6.4L5.3 21H2.2l7.3-8.3L1.8 3h6.4l4.4 5.9zm-1.1 16.2h1.7L7.4 4.7H5.6z" fill="currentColor"/></svg></a><a href="https://www.linkedin.com/company/theaidigroup" target="_blank" rel="noopener" aria-label="Aidi on LinkedIn"><svg viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M3 9.5h4v11H3zm7 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6v5.4h-4v-4.8c0-1.2 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5v4.9h-4z" fill="currentColor"/></svg></a><a href="https://cal.com/joinaidi/30min" target="_blank" rel="noopener" aria-label="Book a call"><svg viewBox="0 0 24 24"><path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></a></div></div>
      <div class="lg"><label><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><select aria-label="Country"><option>United States</option><option>Nigeria</option><option>Others</option></select></label>
        <a href="https://app.joinaidi.com/legal/terms">Terms of Service</a><a href="https://app.joinaidi.com/legal/privacy">Privacy Policy</a><a href="https://app.joinaidi.com/legal/disclosures">Disclosures</a><a href="https://cal.com/joinaidi/30min" target="_blank" rel="noopener">Contact support</a></div>
      <div class="sm">
        <p>© {{ new Date().getFullYear() }} Aidi. All rights reserved. Aidi is a brand of The Aidi Group. Services are provided by Aidi Wealth LLC in the United States and Aidi Technology Limited in Nigeria.</p>
        <p>Aidi is a financial technology and wealth company, not a bank. Deposits, transfers, cards and stablecoin services, where offered, are provided by licensed partners. Cash and stablecoin balances are not bank deposits and are not FDIC or NDIC insured. Any yield is variable and not guaranteed, and rates shown are examples. <a href="https://app.joinaidi.com/legal/disclosures">Full disclosures</a>.</p>
        <p>Investing involves risk, including loss of principal. Disclosures are shared with clients in their jurisdiction. Nothing on this site is personal investment, tax or legal advice.</p>
        <p>Aidi Business is software for companies, provided by the same two companies. It is not a bank or investment adviser and does not offer, sell or solicit securities.</p>
        <p>Third-party names, logos and trademarks belong to their owners. They are shown for illustration only and do not indicate a partnership with, or endorsement by, those companies.</p>
        <p>For any questions, <a href="https://cal.com/joinaidi/30min" target="_blank" rel="noopener">book a call</a> or write to Aidi at 6472 Camden Ave, Suite 204, San Jose, CA 95120, US.</p>
      </div>
    </div></footer>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'About Aidi', link: [{ rel: 'canonical', href: 'https://joinaidi.com/about' }] })
const rows: [string, string, string, string][] = [['VOO', 'S&P 500 ETF', '+1.2%', '#1c547d'], ['AAPL', 'Apple', '+0.8%', '#4f86b4'], ['BTC', 'Bitcoin', '−0.6%', '#a1bdd4']]
// Real logos only (stored in R2).
// Real logos only, from Brandfetch (NUXT_PUBLIC_BRANDFETCH_CLIENT_ID at build): square icons, so all four match. With no
// client ID, or no logo, the square stays empty and the name carries the card.
const linked = [
  { name: 'Chase', domain: 'chase.com', kind: 'Checking', value: '$24,180' },
  { name: 'Charles Schwab', domain: 'schwab.com', kind: 'Retirement', value: '$186,420' },
  { name: 'Robinhood', domain: 'robinhood.com', kind: 'Brokerage', value: '$52,310' },
  { name: 'Coinbase', domain: 'coinbase.com', kind: 'Crypto', value: '$8,940' }
]
const bfId = String((useRuntimeConfig().public as Record<string, unknown>).brandfetchClientId ?? '')
const logo = (d: string) => (bfId ? `https://cdn.brandfetch.io/domain/${d}/w/80/h/80/fallback/404?c=${bfId}` : null)
const bad = reactive<Record<string, boolean>>({})
</script>

<style scoped>
.ab { font-family: 'Instrument Sans', system-ui, sans-serif; color: var(--ink); }
.ab-w { max-width: var(--max); margin: 0 auto; padding: 0 var(--gutter); }
.ab-ey { display: block; font-size: .72rem; font-weight: 500; letter-spacing: .14em; text-transform: uppercase; color: var(--ink-soft); margin-bottom: 22px; }
h1, h2, h3 { font-family: 'Cormorant Garamond', serif; font-weight: 300; letter-spacing: -.02em; margin: 0; }
h1 em, h2 em { font-style: italic; color: var(--blue); }
.ab-hero { padding-top: 90px; text-align: center; }
.ab-hero h1 { font-size: clamp(3rem, 6.2vw, 5.4rem); line-height: 1.04; font-weight: 400; }
.ab-lead { max-width: 640px; margin: 22px auto 0; font-size: 1.1rem; line-height: 1.8; color: #1f1f1f; }
.ab-stage { position: relative; margin-top: 56px; }
.ab-film { position: relative; aspect-ratio: 16 / 7; overflow: hidden; background: #13243b; box-shadow: 0 48px 90px -50px rgba(12,26,46,.55); }
.ab-film video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.ab-film .t { position: absolute; inset: 0; background: linear-gradient(135deg, rgba(38,117,176,.28), rgba(12,26,46,.42)); }
.ab-film .s { position: absolute; inset: 0; background: linear-gradient(to top, rgba(12,26,46,.6) 0%, rgba(12,26,46,0) 55%); }
.ab-fc { position: absolute; z-index: 2; text-align: left; background: rgba(255,255,255,.95); padding: 14px 18px; min-width: 210px; display: flex; flex-direction: column; gap: 2px; box-shadow: 0 26px 50px -26px rgba(12,26,46,.55); animation: abfl 7s ease-in-out infinite; }
.ab-fc.a { left: -24px; bottom: 40px; } .ab-fc.b { right: -24px; top: 36px; animation-delay: -2.5s; } .ab-fc.c { right: 60px; bottom: -26px; animation-delay: -5s; }
@keyframes abfl { 50% { transform: translateY(-7px); } }
.ab-fc span { font-size: .62rem; letter-spacing: .16em; text-transform: uppercase; color: #6b6b6b; }
.ab-fc b { font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: 1.55rem; color: var(--ink); }
.ab-fc em { font-style: normal; font-size: .76rem; color: #6b6b6b; } .ab-fc em.up { color: #2e7d4f; font-weight: 600; }
.ab-why { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin-top: 110px; }
.ab-why > div { border-top: 1px solid #e7e7e4; border-bottom: 1px solid #e7e7e4; display: grid; grid-template-columns: 26px 1fr; column-gap: 14px; row-gap: 2px; align-items: center; padding: 26px 28px; }
.ab-why > div + div { border-left: 1px solid #e7e7e4; } .ab-why > div:first-child { padding-left: 0; }
.ab-why svg { grid-row: span 2; width: 24px; height: 24px; fill: none; stroke: #1c547d; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.ab-why b { font-weight: 500; font-size: .98rem; color: var(--ink); } .ab-why span { font-size: .86rem; color: var(--ink-soft); }
.ab-sec { padding-top: 100px; }
.ab-h2 { font-size: clamp(2.4rem, 5vw, 4.2rem); line-height: 1.1; font-weight: 400; margin: -4px 0 40px; }
.ab-bento { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: 320px 320px 230px; gap: 14px; }
.bt { position: relative; display: flex; flex-direction: column; gap: 6px; padding: 26px; background: #f5f5f3; border: 1px solid #e7e7e4; text-decoration: none; color: var(--ink); overflow: hidden; transition: transform .3s, box-shadow .3s; }
.bt:hover { transform: translateY(-4px); box-shadow: 0 30px 50px -36px rgba(12,26,46,.5); }
.bt .k { font-size: .72rem; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: var(--ink-muted); }
.bt h3 { font-size: 1.75rem; line-height: 1.15; font-weight: 400; max-width: 360px; }
.b1 { grid-column: span 2; } .b4 { grid-column: span 2; } .b5 { grid-column: span 3; }
.dk { background: var(--ink); border-color: var(--ink); color: #fff; } .dk .k { color: #a1bdd4; }
.pf { margin-top: auto; display: grid; gap: 6px; } .pf .r { display: grid; grid-template-columns: 10px 56px 1fr auto; align-items: center; gap: 12px; padding: 10px 14px; background: #fff; border: 1px solid #e7e7e4; font-size: .86rem; animation: abin .6s ease both; }
.pf .r:nth-child(2) { animation-delay: .12s; } .pf .r:nth-child(3) { animation-delay: .24s; } @keyframes abin { from { opacity: 0; transform: translateY(8px); } }
.pf .r i { width: 10px; height: 10px; border-radius: 50% !important; } .pf .r span { color: #6b6b6b; } .pf .r em { font-style: normal; font-weight: 600; color: #2e7d4f; } .pf .r em.dn { color: #b4442f; }
.sw { margin: auto 0 6px; display: flex; align-items: center; gap: 14px; }
.sw .c { width: 62px; height: 62px; border-radius: 50% !important; display: grid; place-items: center; align-content: center; font-size: 24px; font-weight: 700; line-height: 1; } .sw .c small { font-size: 9px; letter-spacing: .08em; margin-top: 3px; opacity: .8; }
.sw .u { background: #fff; color: var(--ink); } .sw .cy { position: relative; width: 62px; height: 62px; } .sw .cy .c { position: absolute; inset: 0; color: #fff; opacity: 0; animation: abcoin 7.5s ease-in-out infinite; }
.sw .k1 { background: #2775ca; } .sw .k2 { background: #26a17b; animation-delay: 2.5s !important; } .sw .k3 { background: #0f7a4d; animation-delay: 5s !important; }
@keyframes abcoin { 0% { opacity: 0; transform: rotateY(90deg) scale(.9); } 6%, 30% { opacity: 1; transform: none; } 36%, 100% { opacity: 0; transform: rotateY(-90deg) scale(.9); } }
.sw .ar { position: relative; width: 40px; height: 30px; color: #a1bdd4; font-size: 20px; } .sw .ar i { position: absolute; left: 0; right: 0; text-align: center; font-style: normal; opacity: 0; } .sw .ar .r { top: -2px; animation: abr 2.4s ease-in-out infinite; } .sw .ar .l { bottom: -2px; animation: abl 2.4s ease-in-out infinite 1.2s; }
@keyframes abr { 0% { opacity: 0; transform: translateX(-12px); } 30%, 60% { opacity: 1; } 100% { opacity: 0; transform: translateX(12px); } } @keyframes abl { 0% { opacity: 0; transform: translateX(12px); } 30%, 60% { opacity: 1; } 100% { opacity: 0; transform: translateX(-12px); } }
.cl { list-style: none; margin: auto 0 0; padding: 0; display: grid; gap: 7px; } .cl li { display: flex; align-items: center; gap: 10px; background: #fff; border: 1px solid #e7e7e4; padding: 9px 12px; font-size: .86rem; }
.cl li::before { content: "✓"; width: 18px; height: 18px; border-radius: 50% !important; background: #2e7d4f; color: #fff; font-size: 10px; display: grid; place-items: center; } .cl li.nx::before { content: ""; background: #fff; border: 2px solid #c98a1a; animation: abbl 1.6s infinite; }
@keyframes abbl { 50% { opacity: .35; } }
.ln { margin-top: auto; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.lt { display: grid; grid-template-columns: 40px 1fr auto; gap: 12px; align-items: center; background: #fff; border: 1px solid #e7e7e4; padding: 12px 14px; }
.lo { width: 40px; height: 40px; border: 1px solid #eeeeeb; display: flex; align-items: center; justify-content: center; overflow: hidden; background: #fff; } .lo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.lx, .lv { display: flex; flex-direction: column; gap: 2px; min-width: 0; } .lx b { font-weight: 500; font-size: .9rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; } .lx em, .lv em { font-style: normal; font-size: .74rem; color: #6b6b66; }
@media (max-width: 600px) { .ln { grid-template-columns: 1fr !important; } }
.lv { text-align: right; } .lv b { font-weight: 500; font-size: .9rem; font-variant-numeric: tabular-nums; } .lv em { color: #2f6b45; }
.bz { display: grid; grid-template-columns: minmax(0, 380px) minmax(0, 1fr); grid-template-rows: auto auto 1fr; column-gap: 30px; background: #eef4f9; border-color: #dce7f1; }
.bz svg { grid-column: 2; grid-row: 1 / span 3; width: 100%; height: 100%; } .bz .ar { fill: rgba(28,84,125,.14); } .bz .lnp { fill: none; stroke: #1c547d; stroke-width: 2.2; stroke-dasharray: 420; stroke-dashoffset: 420; animation: abdraw 2.4s .3s ease forwards; }
@keyframes abdraw { to { stroke-dashoffset: 0; } }
.bz .st { align-self: end; font-size: .86rem; color: var(--ink-soft); } .bz .st b { color: var(--ink); }
.ab-close { padding: 110px var(--gutter) 30px; text-align: center; }
.ab-close h2 { font-size: clamp(2.4rem, 5vw, 4.2rem); line-height: 1.1; font-weight: 400; }
.ab-close .acts { display: flex; gap: 10px; justify-content: center; margin-top: 34px; flex-wrap: wrap; }
.ab-close .acts a { padding: 14px 22px; font-size: 15px; font-weight: 600; text-decoration: none; border: 1px solid #e4e8ee; transition: background .2s, border-color .2s; }
.ab-close .b1 { background: var(--ink); border-color: var(--ink); color: #fff; } .ab-close .b1:hover { background: var(--blue); border-color: var(--blue); }
.ab-close .b2 { background: #fff; color: var(--ink); } .ab-close .b2:hover { border-color: var(--ink); }
.ab-ft { padding: 80px 0 56px; }
.ab-ft .fr { display: flex; justify-content: space-between; align-items: center; padding-bottom: 28px; border-bottom: 1px solid #e2e5eb; } .ab-ft .fr img { height: 30px; width: auto; display: block; }
.ab-ft .soc { display: flex; gap: 10px; } .ab-ft .soc a { width: 38px; height: 38px; display: grid; place-items: center; border: 1px solid #d5d9e0; color: var(--ink); transition: border-color .2s; } .ab-ft .soc a:hover { border-color: var(--ink); } .ab-ft .soc :deep(svg) { width: 17px; height: 17px; }
.ab-ft .lg { display: flex; align-items: center; gap: 18px 40px; flex-wrap: wrap; padding: 56px 0; font-size: 15px; } .ab-ft .lg label { display: flex; align-items: center; gap: 8px; color: var(--ink); } .ab-ft .lg select { font: inherit; border: 0; background: none; color: var(--ink); padding-right: 6px; cursor: pointer; }
.ab-ft .lg a { color: #3b414b; text-decoration: none; } .ab-ft .lg a:hover { text-decoration: underline; }
.ab-ft .sm { display: flex; flex-direction: column; gap: 16px; } .ab-ft .sm p { margin: 0; max-width: 1120px; font-size: 13.5px; line-height: 1.65; color: #6b7280; } .ab-ft .sm a { color: var(--blue); }
@media (prefers-reduced-motion: reduce) { .ab * { animation: none !important; } .bz .lnp { stroke-dashoffset: 0; } .sw .k1 { opacity: 1; } }
@media (max-width: 960px) { .ab-hero { padding-top: 120px; } .ab-film { aspect-ratio: 4 / 3; } .ab-fc { display: none; } .ab-bento { grid-template-rows: none; } .ab-bento { grid-template-columns: 1fr; } .b1, .b4, .b5 { grid-column: auto; } .ln { grid-template-columns: 1fr 1fr; } .bt { min-height: 260px; } .bz { display: flex; } .ab-why { grid-template-columns: 1fr; margin-top: 70px; } .ab-why > div, .ab-why > div:first-child { padding: 18px 0; } .ab-why > div + div { border-left: 0; border-top: 0; } .ab-ft .fr { flex-wrap: wrap; gap: 16px; } }
</style>
