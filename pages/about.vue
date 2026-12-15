<template>
  <div>
    <TheNav />

    <!-- Same hero as the home page: text left, film right. -->
    <section class="hero">
      <div class="hero-text">
        <span class="eyebrow">About Aidi</span>
        <h1 class="hero-title">One group.<br><em>Two ways</em> to grow.</h1>
        <p class="hero-tag">Aidi helps people invest, hold money and plan, and gives companies an AI operating system. Both are built by The Aidi Group, for people and companies in the US, Nigeria and beyond.</p>
        <div class="hero-actions">
          <button class="btn btn-dark" data-cal-link="joinaidi/30min" data-cal-namespace="30min" data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>
            Talk to us
          </button>
          <a class="btn btn-dark" href="https://app.joinaidi.com/aidi" style="text-decoration: none;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            Let's begin
          </a>
        </div>
      </div>
      <div class="hero-visual">
        <div class="video-card">
          <video autoplay muted loop playsinline preload="auto"><source src="https://pub-f138f42d66b748108ebf7432c7314665.r2.dev/iStock-1702872444.mp4" type="video/mp4"></video>
          <div class="video-tint" aria-hidden="true" />
          <div class="video-shade" aria-hidden="true" />
          <div class="ab-float" aria-hidden="true">
            <div class="ab-fc"><span>Portfolio</span><b>$248,910</b><em class="up">▲ 12.4% this year</em></div>
            <div class="ab-fc"><span>Aidi Money</span><b>USD · USDC · ₦</b><em>Convert in minutes</em></div>
          </div>
          <div class="video-caption"><p class="video-caption-text">Built by operators who invest, and report to investors, themselves.</p></div>
        </div>
      </div>
    </section>

    <!-- Two products, like the two sides of the home pages. -->
    <section class="ab-w ab-two">
      <a class="ab-p" href="/">
        <span class="k">For people</span>
        <h2>Aidi</h2>
        <p>Trade US stocks, hold dollars and stablecoins, and follow a plan built with an adviser and AI.</p>
        <div class="ab-ui pf" aria-hidden="true">
          <div v-for="r in rows" :key="r[0]" class="r"><i :style="{ background: r[3] }" /><b>{{ r[0] }}</b><span>{{ r[1] }}</span><em :class="{ dn: r[2].startsWith('−') }">{{ r[2] }}</em></div>
        </div>
        <span class="go">joinaidi.com →</span>
      </a>
      <a class="ab-p dk" href="/business/" target="_blank" rel="noopener">
        <span class="k">For companies</span>
        <h2>Aidi <em>Business</em></h2>
        <p>Built for resilient companies: metrics, fundraising, compliance and money, run by AI.</p>
        <div class="ab-ui ch" aria-hidden="true">
          <svg viewBox="0 0 300 90" preserveAspectRatio="none"><defs><linearGradient id="abg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#a1bdd4" stop-opacity=".35" /><stop offset="1" stop-color="#a1bdd4" stop-opacity="0" /></linearGradient></defs><path class="ar" d="M0 72 C30 70 50 62 80 63 S130 52 160 50 S210 36 240 30 S280 18 300 12 L300 90 L0 90Z" /><path class="ln" d="M0 72 C30 70 50 62 80 63 S130 52 160 50 S210 36 240 30 S280 18 300 12" /></svg>
          <div class="kp"><span>MRR<b>$84.2k</b></span><span>Runway<b>21 mo</b></span><span>Raised<b>$1.9M</b></span></div>
        </div>
        <span class="go">joinaidi.com/business ↗</span>
      </a>
    </section>

    <!-- What Aidi does, in six short tiles. -->
    <section class="ab-w ab-sec">
      <span class="eyebrow">What you get</span>
      <h2 class="ab-h2">Everything in <em>one place.</em></h2>
      <div class="ab-grid">
        <div v-for="t in tiles" :key="t[0]" class="ab-t"><span class="ic" v-html="t[2]" /><b>{{ t[0] }}</b><span>{{ t[1] }}</span></div>
      </div>
    </section>

    <!-- Who stands behind it. -->
    <section class="ab-w ab-sec">
      <div class="ab-facts">
        <div><span class="k">Part of</span><b>The Aidi Group</b><a href="https://theaidigroup.com" target="_blank" rel="noopener">theaidigroup.com ↗</a></div>
        <div><span class="k">United States</span><b>Aidi Wealth LLC</b><em>Advisory services and Aidi Business</em></div>
        <div><span class="k">Nigeria</span><b>Aidi Technology Limited</b><em>Operations and Aidi Business</em></div>
        <div><span class="k">Headquarters</span><b>San Jose, California</b><em>6472 Camden Ave, Suite 204</em></div>
      </div>
      <p class="hero-disclosure ab-disc">Investing involves risk, including loss of principal. Aidi is a brand of The Aidi Group. Advisory services are provided by Aidi Wealth LLC in the United States and operated by Aidi Technology Limited in Nigeria; disclosures are shared with clients in their jurisdiction. Aidi Business, software for companies, is provided by the same two companies and is not a bank or investment adviser.</p>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'About Aidi', link: [{ rel: 'canonical', href: 'https://joinaidi.com/about' }] })
const rows: [string, string, string, string][] = [['VOO', 'S&P 500 ETF', '+1.2%', '#1c547d'], ['AAPL', 'Apple', '+0.8%', '#4f86b4'], ['USDC', 'Aidi Money', '12,500', '#2775ca'], ['BTC', 'Bitcoin', '−0.6%', '#a1bdd4']]
const ic = (d: string) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
const tiles: [string, string, string][] = [
  ['Trading', 'US stocks, ETFs and digital assets.', ic('M4 17l5-5 4 4 7-7M15 9h5v5')],
  ['Aidi Money', 'Dollars, stablecoins and naira.', ic('M9 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM15 7.3a5 5 0 0 1 0 9.4')],
  ['Your plan', 'Built with AI, checked by an adviser.', ic('M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6')],
  ['Accounts elsewhere', 'Banks and brokerages in one view.', ic('M3 10l9-6 9 6M5 10v8M19 10v8M9 10v8M15 10v8M3 20h18')],
  ['Aidi AI', 'Answers about your own money.', ic('M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7-4.7-1.8 4.7-1.8z')],
  ['Safe by design', 'Licensed partners and two-step sign-in.', ic('M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z M9 12l2 2 4-4')]
]
</script>

<style scoped>
.ab-w { max-width: var(--max); margin: 0 auto; padding: 0 var(--gutter); }
.ab-sec { padding-top: 110px; }
.ab-float { position: absolute; z-index: 3; top: 24px; right: 24px; display: flex; flex-direction: column; gap: 10px; }
.ab-fc { background: rgba(255,255,255,.94); padding: 12px 16px; min-width: 210px; display: flex; flex-direction: column; gap: 2px; box-shadow: 0 20px 40px -24px rgba(12,26,46,.6); animation: abfl 7s ease-in-out infinite; }
.ab-fc + .ab-fc { animation-delay: -3s; }
@keyframes abfl { 50% { transform: translateY(-6px); } }
.ab-fc span { font-size: .62rem; letter-spacing: .16em; text-transform: uppercase; color: #6b6b6b; }
.ab-fc b { font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: 1.5rem; color: var(--ink); }
.ab-fc em { font-style: normal; font-size: .76rem; color: #6b6b6b; } .ab-fc em.up { color: #2e7d4f; font-weight: 600; }
.ab-two { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; padding-top: 40px; }
.ab-p { position: relative; display: flex; flex-direction: column; padding: 40px; min-height: 470px; text-decoration: none; color: var(--ink); background: #f5f5f3; border: 1px solid #e7e7e4; overflow: hidden; transition: transform .35s ease, box-shadow .35s ease; }
.ab-p:hover { transform: translateY(-4px); box-shadow: 0 40px 70px -45px rgba(12,26,46,.55); }
.ab-p .k, .ab-facts .k { font-size: .7rem; font-weight: 500; letter-spacing: .18em; text-transform: uppercase; color: var(--gold); }
.ab-p h2 { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(2.6rem, 4vw, 3.6rem); line-height: 1; margin: 14px 0 12px; } .ab-p h2 em { font-style: italic; color: #a1bdd4; }
.ab-p p { font-size: 1rem; line-height: 1.65; color: var(--ink-soft); max-width: 420px; margin: 0; }
.ab-p .go { margin-top: auto; padding-top: 24px; font-size: .9rem; font-weight: 600; }
.ab-p.dk { background: var(--ink); border-color: var(--ink); color: #fff; } .ab-p.dk .k { color: #a1bdd4; } .ab-p.dk p { color: #c9d6e4; }
.ab-ui { margin-top: 28px; }
.pf .r { display: grid; grid-template-columns: 10px 60px 1fr auto; align-items: center; gap: 12px; padding: 11px 14px; background: #fff; border: 1px solid #e7e7e4; margin-bottom: 6px; font-size: .86rem; animation: abin .6s ease both; }
.pf .r:nth-child(2) { animation-delay: .12s; } .pf .r:nth-child(3) { animation-delay: .24s; } .pf .r:nth-child(4) { animation-delay: .36s; }
@keyframes abin { from { opacity: 0; transform: translateY(8px); } }
.pf .r i { width: 10px; height: 10px; border-radius: 50% !important; } .pf .r span { color: #6b6b6b; } .pf .r em { font-style: normal; font-weight: 600; color: #2e7d4f; font-variant-numeric: tabular-nums; } .pf .r em.dn { color: #b4442f; }
.ch svg { width: 100%; height: 110px; display: block; } .ch .ar { fill: url(#abg); } .ch .ln { fill: none; stroke: #a1bdd4; stroke-width: 2.2; stroke-dasharray: 420; stroke-dashoffset: 420; animation: abdraw 2.4s .3s ease forwards; }
@keyframes abdraw { to { stroke-dashoffset: 0; } }
.ch .kp { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid rgba(255,255,255,.12); margin-top: 10px; padding-top: 14px; } .ch .kp span { display: flex; flex-direction: column; font-size: .7rem; letter-spacing: .14em; text-transform: uppercase; color: #9fb0c9; } .ch .kp b { font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: 1.6rem; letter-spacing: 0; text-transform: none; color: #fff; }
.ab-h2 { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(2.4rem, 4.4vw, 4.2rem); line-height: 1.02; letter-spacing: -.02em; margin: -18px 0 40px; } .ab-h2 em { font-style: italic; color: var(--blue); }
.ab-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: #e7e7e4; border: 1px solid #e7e7e4; }
.ab-t { background: #fff; padding: 30px 28px; display: flex; flex-direction: column; gap: 6px; transition: background .25s; } .ab-t:hover { background: #f5f5f3; }
.ab-t .ic { width: 40px; height: 40px; display: grid; place-items: center; background: var(--ink); color: #fff; margin-bottom: 12px; transition: background .25s; } .ab-t:hover .ic { background: var(--gold); } .ab-t .ic :deep(svg) { width: 20px; height: 20px; }
.ab-t b { font-size: 1rem; } .ab-t > span:last-child { font-size: .9rem; color: var(--ink-soft); }
.ab-facts { display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid #e7e7e4; }
.ab-facts div { padding: 26px 22px 0 0; display: flex; flex-direction: column; gap: 4px; } .ab-facts div + div { padding-left: 22px; border-left: 1px solid #e7e7e4; }
.ab-facts b { font-family: 'Cormorant Garamond', serif; font-weight: 400; font-size: 1.6rem; line-height: 1.2; }
.ab-facts em, .ab-facts a { font-style: normal; font-size: .85rem; color: var(--ink-soft); text-decoration: none; } .ab-facts a:hover { color: var(--blue); }
.ab-disc { max-width: 760px !important; margin: 56px 0 90px !important; }
@media (max-width: 960px) { .ab-two, .ab-grid, .ab-facts { grid-template-columns: 1fr; } .ab-facts div + div { padding-left: 0; border-left: 0; } .ab-p { min-height: 0; padding: 28px; } .ab-float { display: none; } }
</style>
