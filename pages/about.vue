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

      <!-- 2. The story, short. -->
      <section class="ab-w ab-story">
        <div>
          <span class="ab-ey">Why we built it</span>
          <h2>Family-office investing was out of reach. <em>So was a proper back office.</em></h2>
        </div>
        <div>
          <p>We built Aidi so a professional in Lagos or San Jose can trade US stocks, hold dollars and stablecoins and follow a real plan, and a founder anywhere can keep the numbers, the raise and the paperwork current with AI.</p>
          <dl class="ab-nums">
            <div><dt>2</dt><dd>products</dd></div>
            <div><dt>2</dt><dd>home markets</dd></div>
            <div><dt>1</dt><dd>group behind them</dd></div>
          </dl>
        </div>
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
            <div class="ln"><span v-for="a in linked" :key="a"><i />{{ a }}</span></div>
          </a>
          <a class="bt b5 bz" href="/business/" target="_blank" rel="noopener">
            <span class="k">Aidi Business ↗</span><h3>An AI operating system for companies.</h3>
            <svg viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true"><path class="ar" d="M0 64 C30 62 50 55 80 56 S130 46 160 44 S210 32 240 26 S280 16 300 10 L300 80 L0 80Z" /><path class="lnp" d="M0 64 C30 62 50 55 80 56 S130 46 160 44 S210 32 240 26 S280 16 300 10" /></svg>
            <span class="st">MRR <b>$84.2k</b> · Runway <b>21 mo</b></span>
          </a>
        </div>
      </section>

      <!-- 4. Who stands behind it. -->
      <section class="ab-w ab-sec">
        <span class="ab-ey">Who we are</span>
        <div class="ab-facts">
          <div><span class="k">Part of</span><b>The Aidi Group</b><a href="https://theaidigroup.com" target="_blank" rel="noopener">theaidigroup.com ↗</a></div>
          <div><span class="k">Where we work</span><b>US, Nigeria and beyond</b><em>People and companies</em></div>
          <div><span class="k">Talk to us</span><b>Book a call</b><a href="https://cal.com/joinaidi/30min" target="_blank" rel="noopener">cal.com/joinaidi ↗</a></div>
          <div><span class="k">Headquarters</span><b>San Jose, California</b><em>6472 Camden Ave, Suite 204</em></div>
        </div>
      </section>

      <!-- 5. Close. -->
      <section class="ab-w ab-end">
        <h2>Start with <em>Aidi.</em></h2>
        <div class="hero-actions ab-acts">
          <button class="btn btn-dark" data-cal-link="joinaidi/30min" data-cal-namespace="30min" data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" /></svg>
            Talk to us
          </button>
          <a class="btn btn-dark" href="https://app.joinaidi.com/aidi" style="text-decoration: none;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
            Let's begin
          </a>
        </div>
        <p class="hero-disclosure ab-disc">Investing involves risk, including loss of principal. Aidi is a brand of The Aidi Group; disclosures are shared with clients in their jurisdiction. Aidi Business is software for companies and is not a bank or investment adviser.</p>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'About Aidi', link: [{ rel: 'canonical', href: 'https://joinaidi.com/about' }] })
const rows: [string, string, string, string][] = [['VOO', 'S&P 500 ETF', '+1.2%', '#1c547d'], ['AAPL', 'Apple', '+0.8%', '#4f86b4'], ['BTC', 'Bitcoin', '−0.6%', '#a1bdd4']]
const linked = ['Chase', 'Charles Schwab', 'Robinhood', 'Coinbase']
</script>

<style scoped>
.ab { font-family: 'Instrument Sans', system-ui, sans-serif; color: var(--ink); }
.ab-w { max-width: var(--max); margin: 0 auto; padding: 0 var(--gutter); }
.ab-ey { display: block; font-size: .7rem; font-weight: 500; letter-spacing: .22em; text-transform: uppercase; color: var(--ink-soft); margin-bottom: 22px; }
h1, h2, h3 { font-family: 'Cormorant Garamond', serif; font-weight: 300; letter-spacing: -.02em; margin: 0; }
h1 em, h2 em { font-style: italic; color: var(--blue); }
.ab-hero { padding-top: 150px; text-align: center; }
.ab-hero h1 { font-size: clamp(2.8rem, 5.2vw, 4.8rem); line-height: 1.02; }
.ab-lead { max-width: 560px; margin: 22px auto 0; font-size: 1.02rem; line-height: 1.7; color: var(--ink-soft); }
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
.ab-story { display: grid; grid-template-columns: 1.1fr .9fr; gap: 72px; align-items: end; padding-top: 130px; }
.ab-story h2 { font-size: clamp(2.2rem, 3.6vw, 3.4rem); line-height: 1.08; }
.ab-story p { font-size: 1.02rem; line-height: 1.75; color: var(--ink-soft); margin: 0 0 30px; }
.ab-nums { display: grid; grid-template-columns: repeat(3, 1fr); margin: 0; border-top: 1px solid #e7e7e4; }
.ab-nums div { padding-top: 18px; } .ab-nums dt { font-family: 'Cormorant Garamond', serif; font-size: 2.8rem; font-weight: 300; line-height: 1; } .ab-nums dd { margin: 6px 0 0; font-size: .7rem; letter-spacing: .16em; text-transform: uppercase; color: var(--ink-muted); }
.ab-sec { padding-top: 120px; }
.ab-h2 { font-size: clamp(2.4rem, 4.4vw, 4rem); line-height: 1.02; margin: -4px 0 40px; }
.ab-bento { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: 300px 300px 220px; gap: 14px; }
.bt { position: relative; display: flex; flex-direction: column; gap: 6px; padding: 26px; background: #f5f5f3; border: 1px solid #e7e7e4; text-decoration: none; color: var(--ink); overflow: hidden; transition: transform .3s, box-shadow .3s; }
.bt:hover { transform: translateY(-4px); box-shadow: 0 30px 50px -36px rgba(12,26,46,.5); }
.bt .k { font-size: .66rem; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; color: var(--ink-muted); }
.bt h3 { font-size: 1.7rem; line-height: 1.12; max-width: 340px; }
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
.ln { margin-top: auto; display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; } .ln span { display: flex; align-items: center; gap: 8px; background: #fff; border: 1px solid #e7e7e4; padding: 9px 12px; font-size: .84rem; } .ln i { width: 7px; height: 7px; border-radius: 50% !important; background: #2e7d4f; box-shadow: 0 0 0 3px rgba(46,125,79,.15); }
.bz { display: grid; grid-template-columns: minmax(0, 380px) minmax(0, 1fr); grid-template-rows: auto auto 1fr; column-gap: 30px; background: #eef4f9; border-color: #dce7f1; }
.bz svg { grid-column: 2; grid-row: 1 / span 3; width: 100%; height: 100%; } .bz .ar { fill: rgba(28,84,125,.14); } .bz .lnp { fill: none; stroke: #1c547d; stroke-width: 2.2; stroke-dasharray: 420; stroke-dashoffset: 420; animation: abdraw 2.4s .3s ease forwards; }
@keyframes abdraw { to { stroke-dashoffset: 0; } }
.bz .st { align-self: end; font-size: .86rem; color: var(--ink-soft); } .bz .st b { color: var(--ink); }
.ab-facts { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid #e7e7e4; }
.ab-facts div { padding: 26px 22px 0 0; display: flex; flex-direction: column; gap: 4px; } .ab-facts div + div { padding-left: 22px; border-left: 1px solid #e7e7e4; }
.ab-facts .k { font-size: .66rem; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; color: var(--ink-muted); }
.ab-facts b { font-family: 'Cormorant Garamond', serif; font-weight: 400; font-size: 1.6rem; line-height: 1.2; }
.ab-facts em, .ab-facts a { font-style: normal; font-size: .85rem; color: var(--ink-soft); text-decoration: none; } .ab-facts a:hover { color: var(--blue); }
.ab-end { padding-top: 130px; padding-bottom: 90px; text-align: center; }
.ab-end h2 { font-size: clamp(2.6rem, 4.6vw, 4.2rem); line-height: 1; }
.ab-acts { justify-content: center; margin: 30px 0 0 !important; }
.ab-disc { max-width: 640px !important; margin: 48px auto 0 !important; }
@media (prefers-reduced-motion: reduce) { .ab * { animation: none !important; } .bz .lnp { stroke-dashoffset: 0; } .sw .k1 { opacity: 1; } }
@media (max-width: 960px) { .ab-hero { padding-top: 120px; } .ab-film { aspect-ratio: 4 / 3; } .ab-fc { display: none; } .ab-story, .ab-bento, .ab-facts { grid-template-columns: 1fr; } .ab-bento { grid-template-rows: none; } .b1, .b4, .b5 { grid-column: auto; } .ln { grid-template-columns: 1fr 1fr; } .bt { min-height: 260px; } .bz { display: flex; } .ab-facts div + div { padding-left: 0; border-left: 0; } .ab-story { gap: 30px; } }
</style>
