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

      <!-- 3. What Aidi does: the same blocks as joinaidi.com/advisors and the business homepage. -->
      <section class="ab-w ab-sec abx">
        <span class="ab-ey">What we build</span>
        <h2 class="ab-h2">Everything in <em>one place.</em></h2>
        <div class="nh-bento" :class="{ nob1: !C['jn.about.markets_label'] }">
          <a v-if="C['jn.about.markets_label']" class="b b1 ab-b1" href="https://app.joinaidi.com/aidi"><span class="k">{{ C['jn.about.markets_label'] }}</span><h3>{{ C['jn.about.markets_title'] }}</h3><div class="adv-chart"><svg viewBox="0 0 520 190" preserveAspectRatio="none" class="adv-cs"><line x1="0" x2="520" y1="63" y2="63" stroke="#e7ebf0" vector-effect="non-scaling-stroke" /><line x1="0" x2="520" y1="126" y2="126" stroke="#e7ebf0" vector-effect="non-scaling-stroke" /><defs><linearGradient id="abg2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1c547d" stop-opacity=".2" /><stop offset="1" stop-color="#1c547d" stop-opacity="0" /></linearGradient></defs><polygon points="0,150.0 20,135.7 40,128.8 60,128.5 80,126.9 100,119.8 120,111.5 140,110.0 160,116.3 180,123.1 200,123.0 220,116.6 240,111.6 260,112.2 280,114.0 300,108.9 320,95.6 340,81.3 360,73.6 380,71.7 400,68.3 420,59.0 440,48.5 460,44.8 480,49.6 500,55.9 520,56.0 520,190 0,190" fill="url(#abg2)" /><polyline points="0,150.0 20,135.7 40,128.8 60,128.5 80,126.9 100,119.8 120,111.5 140,110.0 160,116.3 180,123.1 200,123.0 220,116.6 240,111.6 260,112.2 280,114.0 300,108.9 320,95.6 340,81.3 360,73.6 380,71.7 400,68.3 420,59.0 440,48.5 460,44.8 480,49.6 500,55.9 520,56.0" fill="none" stroke="#0c1a2e" stroke-width="2.4" vector-effect="non-scaling-stroke" /></svg></div><span class="st">Portfolio <b>$248,910</b> <em>▲ 12.4% this year</em></span></a>
          <a class="b b2" href="https://app.joinaidi.com/aidi"><span class="k">Your plan</span><h3>{{ C['jn.about.plan_title'] }}</h3><ul class="g-cal"><li class="ok">Emergency fund</li><li class="ok">Retirement on track</li><li class="nx">Children's education <em>Next</em></li></ul></a>
          <a class="b b3" href="/advisors/"><span class="k">Advisors</span><h3>A licensed advisor, if you want one.</h3><p class="adv-p">{{ C['jn.about.advisors_body'] }}</p><div class="g-chips"><span>Retirement</span><span>Income</span><span>Family abroad</span></div></a>
          <a class="b b4" href="https://business.joinaidi.com/" target="_blank" rel="noopener"><span class="k">Aidi Business ↗</span><h3>An AI operating system for companies.</h3><div class="g-mail"><div class="m"><b>Board pack for Q4 is ready</b><span>Statements, runway and investor update</span></div><span class="op">MRR <b>$84.2k</b> · Runway <b>21 mo</b></span></div></a>
          <a class="b b5" href="https://app.joinaidi.com/aidi"><span class="k">Aidi Money</span><h3>Dollars, stablecoins and naira.</h3><div class="g-swap"><span class="c u">$<small>USD</small></span><span class="ar"><i class="r">→</i><i class="l">←</i></span><span class="cy"><span class="c k1 lg"><img src="https://pub-f138f42d66b748108ebf7432c7314665.r2.dev/aidi-ventures/logos/usdc.png" alt="USDC"></span><span class="c k2 lg"><img src="https://pub-f138f42d66b748108ebf7432c7314665.r2.dev/aidi-ventures/logos/usdt.png" alt="USDT"></span><span class="c k3">₦<small>NGN</small></span></span></div><span class="st">Pay anyone, anywhere</span></a>
          <a class="b b6" href="https://app.joinaidi.com/aidi"><span class="k">Accounts elsewhere</span><h3>Banks and brokerages in one view.</h3><span class="st"><span>Linked<b>4</b></span><span>Synced<b>Daily</b></span><span>Net worth<b>$271,850</b></span></span>
            <ul class="ab-bk"><li v-for="a in linked" :key="a.name"><span class="lo"><img v-if="logo(a.domain) && !bad[a.name]" :src="logo(a.domain)!" :alt="a.name + ' logo'" loading="lazy" @error="bad[a.name] = true"></span><span class="lx"><b>{{ a.name }}</b><em>{{ a.kind }}</em></span><span class="lv">{{ a.value }}</span></li></ul></a>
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
        <a href="/legal/terms">Terms of Service</a><a href="/legal/privacy">Privacy Policy</a><a href="/legal/disclosures">Disclosures</a><a href="https://cal.com/joinaidi/30min" target="_blank" rel="noopener">Contact support</a></div>
      <div class="sm">
        <p>© {{ new Date().getFullYear() }} Aidi. All rights reserved. Aidi is a brand of The Aidi Group. Services are provided by Aidi Wealth LLC in the United States and Aidi Technology Limited in Nigeria.</p>
        <p>Aidi is a financial technology and wealth company, not a bank. Deposits, transfers, cards and stablecoin services, where offered, are provided by licensed partners. Cash and stablecoin balances are not bank deposits and are not FDIC or NDIC insured.{{ C['jn.foot.rate_note'] }} <a href="/legal/disclosures">Full disclosures</a> · <a href="/legal/disclosures#licences">Licences</a>.</p>
        <p>Investing involves risk, including loss of principal. Disclosures are shared with clients in their jurisdiction. Nothing on this site is personal investment, tax or legal advice.</p>
        <p>Aidi Business is software for companies, provided by the same two companies. {{ C['jn.foot.biz_note'] }}</p>
        <p>Third-party names, logos and trademarks belong to their owners. They are shown for illustration only and do not indicate a partnership with, or endorsement by, those companies.</p>
        <p>For any questions, <a href="https://cal.com/joinaidi/30min" target="_blank" rel="noopener">book a call</a> or write to Aidi at 6472 Camden Ave, Suite 204, San Jose, CA 95120, US.</p>
      </div>
    </div></footer>
  </div>
</template>

<script setup lang="ts">
// Wording behind the compliance switches in Aidi OS, filled in when the site is built (modules/site-copy.ts).
import C from '#site-copy'
useHead({ title: 'About Aidi', link: [{ rel: 'canonical', href: 'https://joinaidi.com/about' }] })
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
@media (prefers-reduced-motion: reduce) { .ab * { animation: none !important; } .abx .g-swap .k1 { opacity: 1; transform: none; } }
@media (max-width: 960px) { .ab-hero { padding-top: 120px; } .ab-film { aspect-ratio: 4 / 3; } .ab-fc { display: none; } .ab-why { grid-template-columns: 1fr; margin-top: 70px; } .ab-why > div, .ab-why > div:first-child { padding: 18px 0; } .ab-why > div + div { border-left: 0; border-top: 0; } .ab-ft .fr { flex-wrap: wrap; gap: 16px; } }
.abx .k { display: block; font-size: 11.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--g); font-weight: 600; }
.abx .nh-bento { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: 330px 300px 240px; gap: 16px; }
.abx .b { position: relative; background: var(--m); border: 1px solid var(--r); padding: 26px; display: flex; flex-direction: column; gap: 6px; text-decoration: none; color: inherit; overflow: hidden; transition: transform .3s, box-shadow .3s; }
.abx .b:hover { transform: translateY(-4px); box-shadow: 0 30px 50px -36px rgba(12,26,46,.5); }
.abx .b h3 { margin: 4px 0 0; font-family: "Cormorant Garamond", Georgia, serif; font-size: 1.75rem; line-height: 1.15; letter-spacing: -.01em; color: var(--n); font-weight: 400; }
.abx .b1 { grid-column: span 2; }
/* Without the trading block (compliance switch off): Aidi Money and Accounts elsewhere share one row, as two boxes. */
.abx .nh-bento.nob1 { grid-template-rows: 330px minmax(330px, auto); }
.abx .nob1 .b5 { grid-column: span 1; }
.abx .b6 { grid-column: span 3; display: grid; grid-template-columns: minmax(0, 380px) minmax(0, 1fr); grid-template-rows: auto auto 1fr; column-gap: 48px; }
.abx .nob1 .b6 { grid-column: span 2; grid-template-columns: minmax(0, 1fr) auto; grid-template-rows: auto auto 1fr; column-gap: 24px; }
.abx .nob1 .b6 .k { grid-column: 1; grid-row: 1; } .abx .nob1 .b6 h3 { grid-column: 1; grid-row: 2; }
.abx .nob1 .b6 .st { grid-column: 2; grid-row: 1 / span 2; align-self: start; justify-content: flex-end; }
.abx .nob1 .ab-bk { grid-column: 1 / -1; grid-row: 3; align-self: end; margin-top: 18px; }
.abx .b6 .st { display: flex; gap: 22px; flex-wrap: wrap; align-items: baseline; }
.abx .b6 .st span { display: flex; flex-direction: column; font-size: 12.5px; }
.abx .b5 { background: var(--n); border-color: var(--n); }
.abx .b5 h3, .abx .b5 .st { color: #fff; }
.abx .b5 .k { color: var(--s); }
.abx .st { margin-top: auto; font-size: 14px; color: var(--g); }
.abx .st b { color: var(--n); font-size: 18px; }
.abx .st em { font-style: normal; color: #2e7d4f; font-weight: 600; }
.abx .b1 .st { position: absolute; top: 24px; right: 26px; margin: 0; text-align: right; display: flex; align-items: baseline; gap: 8px; }
.abx .b1 .st b { font-size: 24px; }
.abx .g-chips { display: flex; gap: 6px; margin-top: 12px; }
.abx .g-chips span { font-size: 12px; border: 1px solid var(--r); background: #fff; padding: 4px 8px; color: var(--g); }
.abx .g-cal { list-style: none; margin: auto 0 0; padding: 0; display: grid; gap: 8px; }
.abx .g-cal li { display: flex; align-items: center; gap: 10px; background: #fff; border: 1px solid var(--r); padding: 9px 12px; font-size: 13.5px; color: var(--n); }
.abx .g-cal li::before { content: "✓"; width: 18px; height: 18px; border-radius: 50% !important; background: #2e7d4f; color: #fff; font-size: 10px; display: grid; place-items: center; }
.abx .g-cal li.nx::before { content: ""; background: #fff; border: 2px solid #c98a1a; animation: nhblink 1.6s infinite; }
.abx .g-cal em { margin-left: auto; font-style: normal; color: #a5620f; font-weight: 600; }
.abx .g-mail { margin-top: auto; }
.abx .g-mail .m { background: #fff; border: 1px solid var(--r); padding: 12px 14px; display: flex; flex-direction: column; gap: 3px; font-size: 13px; color: var(--g); }
.abx .g-mail .m b { color: var(--n); font-size: 14px; }
.abx .g-mail .op { display: block; margin-top: 10px; font-size: 13.5px; color: var(--g); }
.abx .g-mail .op b { color: var(--n); font-size: 18px; }
.abx .g-swap { margin: auto 0 10px; display: flex; align-items: center; gap: 14px; }
.abx .g-swap .c { width: 64px; height: 64px; border-radius: 50% !important; display: grid; place-items: center; align-content: center; font-size: 26px; font-weight: 700; line-height: 1; }
.abx .g-swap .c small { font-size: 9px; letter-spacing: .08em; font-weight: 600; margin-top: 3px; opacity: .8; }
.abx .g-swap .u { background: #fff; color: var(--n); }
.abx .g-swap .cy { position: relative; width: 64px; height: 64px; }
.abx .g-swap .cy .c { position: absolute; inset: 0; color: #fff; opacity: 0; transform: rotateY(90deg) scale(.9); animation: nhcoin 7.5s ease-in-out infinite; }
.abx .g-swap .k1 { background: #2775ca; }
.abx .g-swap .k2 { background: #26a17b; animation-delay: 2.5s !important; }
.abx .g-swap .k3 { background: #0f7a4d; animation-delay: 5s !important; }
.abx .g-swap .ar { position: relative; width: 44px; height: 30px; color: var(--s); font-size: 20px; }
.abx .g-swap .ar i { position: absolute; left: 0; right: 0; text-align: center; font-style: normal; opacity: 0; }
.abx .g-swap .ar .r { top: -2px; animation: nhar 2.4s ease-in-out infinite; }
.abx .g-swap .ar .l { bottom: -2px; animation: nhal 2.4s ease-in-out infinite 1.2s; }
@media (max-width: 960px)  { .abx .nh-bento { grid-template-columns: 1fr; grid-template-rows: none; grid-auto-rows: auto; } .abx .b1, .abx .b6, .abx .nob1 .b5 { grid-column: auto; } .abx .b1 .k { order: -3; } .abx .b1 h3 { order: -2; } .abx .b1 .st { order: -1; position: static; justify-content: flex-start; text-align: left; flex-wrap: wrap; gap: 6px 8px; margin: 2px 0 18px; } .abx .b1 .st b { font-size: 22px; } .abx .b6 { display: flex; } .abx .b { min-height: 260px; } }
.abx .adv-chart { margin-top: auto; height: 170px; }
.abx .adv-p { margin: 8px 0 0; font-size: 14px; line-height: 1.6; color: var(--g); max-width: 300px; }
@keyframes nhblink { 50% { opacity: .35; } }
@keyframes nhcoin { 0% { opacity: 0; transform: rotateY(90deg) scale(.9); } 6%, 30% { opacity: 1; transform: none; } 36%, 100% { opacity: 0; transform: rotateY(-90deg) scale(.9); } }
@keyframes nhar { 0% { opacity: 0; transform: translateX(-12px); } 30%, 60% { opacity: 1; } 100% { opacity: 0; transform: translateX(12px); } }
@keyframes nhal { 0% { opacity: 0; transform: translateX(12px); } 30%, 60% { opacity: 1; } 100% { opacity: 0; transform: translateX(-12px); } }
.abx .g-swap .c.lg { background: #fff; overflow: hidden; }
.abx .g-swap .c.lg img { width: 100%; height: 100%; display: block; border-radius: 50% !important; }
.abx .adv-cs { width: 100%; height: 100%; display: block; }
.abx { --n: #0c1a2e; --b: #1c547d; --s: #a1bdd4; --m: #f4f6f9; --r: #e4e8ee; --g: #5b6675; }
.abx a.b { text-decoration: none; color: inherit; }
.abx .b h3 { font-family: "Cormorant Garamond", Georgia, serif; }
.abx .ab-b1 h3 { max-width: 52%; }
.abx .ab-bk { grid-column: 2; grid-row: 1 / span 3; align-self: center; list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.abx .ab-bk li { display: grid; grid-template-columns: 40px 1fr auto; gap: 12px; align-items: center; background: #fff; border: 1px solid var(--r); padding: 11px 14px; }
.abx .ab-bk .lo { width: 40px; height: 40px; border: 1px solid #eef1f4; background: #fff; display: grid; place-items: center; overflow: hidden; }
.abx .ab-bk .lo img { width: 100%; height: 100%; object-fit: contain; }
.abx .ab-bk .lx { display: flex; flex-direction: column; font-size: 13px; min-width: 0; }
.abx .ab-bk .lx b { font-weight: 600; color: var(--n); }
.abx .ab-bk .lx em { font-style: normal; color: var(--g); font-size: 12px; }
.abx .ab-bk .lv { font-weight: 600; font-size: 13px; color: var(--n); font-variant-numeric: tabular-nums; }
@media (max-width: 960px) { .abx .nh-bento.nob1 { grid-template-rows: none; } .abx .nob1 .b5, .abx .nob1 .b6 { grid-column: auto; } .abx .nob1 .b6 { grid-template-columns: 1fr; } .abx .nob1 .b6 .st { grid-column: 1; grid-row: auto; justify-content: flex-start; margin-top: 10px; } .abx .nob1 .ab-bk { grid-row: auto; } }
@media (max-width: 960px) { .abx .ab-b1 h3 { max-width: none; } .abx .ab-bk { grid-column: auto; grid-row: auto; align-self: stretch; margin-top: 14px; grid-template-columns: 1fr; } }
</style>
