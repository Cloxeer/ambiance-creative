import re
P = 'D:/HaliteStudio/projects/ws_ambiance-creative_q7d3xk/'
c = open(P + 'public/ambiance.css', encoding='utf-8').read()

# --- mobile nav: Halite-style full-screen overlay
a = c.index('@media (max-width: 899px) {\n  .menu-toggle { display: inline-flex; }')
b = c.index('/* Hero: the hook')
nav = '''@media (max-width: 899px) {
  .menu-toggle { display: inline-flex; position: relative; z-index: 51; }
  body.menu-open { overflow: hidden; }
  .nav { position: fixed; inset: var(--header-h) 0 0 0; z-index: 40; flex-direction: column; align-items: center; justify-content: center; gap: var(--s-4); padding: var(--s-4) var(--gutter); background: var(--white); opacity: 0; visibility: hidden; pointer-events: none; transition: opacity 0.35s ease, visibility 0.35s ease; }
  .nav.is-open { opacity: 1; visibility: visible; pointer-events: auto; }
  .nav > * { opacity: 0; transform: translateY(16px); transition: opacity 0.4s ease-out, transform 0.4s ease-out, color 0.15s; }
  .nav.is-open > * { opacity: 1; transform: none; }
  .nav.is-open > *:nth-child(1) { transition-delay: 0.05s; }
  .nav.is-open > *:nth-child(2) { transition-delay: 0.1s; }
  .nav.is-open > *:nth-child(3) { transition-delay: 0.15s; }
  .nav.is-open > *:nth-child(4) { transition-delay: 0.2s; }
  .nav.is-open > *:nth-child(5) { transition-delay: 0.25s; }
  .nav:not(.is-open) > * { transition-delay: 0s; transition-duration: 0.2s; }
  .nav a:not(.btn) { min-height: 52px; padding: 0; font-size: var(--t-31); letter-spacing: 0; text-transform: none; color: var(--ink); }
  .nav .btn { margin: var(--s-1) 0 0; }
}

'''
c = c[:a] + nav + c[b:]

# --- products: 2 per row, 4 across on wide screens
a = c.index('.products {')
b = c.index('.shop-more')
prod = '''.products { display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--s-5) var(--s-3); }
.product { display: flex; flex-direction: column; gap: var(--s-2); }
.product .frame img { aspect-ratio: 1 / 1; object-position: 50% 58%; transition: transform 0.7s var(--ease); }
.product-body { display: flex; flex-direction: column; gap: 4px; flex: 1; }
.product h3 { font: 500 var(--t-20) / 1.2 var(--font); }
.product p { color: var(--mid); font-size: var(--t-16); line-height: 1.4; }
.product-foot { display: flex; align-items: center; justify-content: space-between; gap: var(--s-2); padding-top: var(--s-2); border-top: 1px solid var(--line); }
.price { font: 500 var(--t-20) / 1 var(--font); }
@media (hover: hover) and (pointer: fine) { .product:hover .frame img { transform: scale(1.04); } }
@media (min-width: 1100px) { .products { grid-template-columns: repeat(4, 1fr); gap: var(--s-4); } }
@media (max-width: 559px) { .product-foot { flex-direction: column; align-items: stretch; gap: var(--s-1); } .product .btn--sm { width: 100%; } .product h3 { font-size: var(--t-16); } }
'''
c = c[:a] + prod + c[b:]
c = re.sub(r'@media \(max-width: 899px\) \{ \.products \{[^}]*\} \.product \.frame img \{[^}]*\} \}\n', '', c)

# --- gifts: centered stack
a = c.index('.tiers {')
b = c.index('.quote {')
gifts = '''.gifts { display: flex; flex-direction: column; align-items: center; text-align: center; gap: var(--s-6); }
.gifts-media { width: 100%; }
.gifts-media .frame img { aspect-ratio: 21 / 9; object-position: 50% 62%; }
.gifts-copy { display: flex; flex-direction: column; align-items: center; gap: var(--s-3); max-width: 760px; }
.gifts-copy .lead { max-width: 46ch; }
.tiers { display: grid; grid-template-columns: 1fr 1fr; gap: var(--s-2); width: 100%; margin-block: var(--s-1); text-align: center; }
.tier { padding: var(--s-3); border: 1px solid var(--line-dark); border-radius: 2px; }
.tier h3 { font: 500 var(--t-25) / 1.2 var(--font); margin-bottom: var(--s-1); }
.tier p { font-size: var(--t-20); line-height: 1.4; color: var(--on-dark-muted); }
@media (max-width: 699px) { .tiers { grid-template-columns: 1fr; } .gifts-media .frame img { aspect-ratio: 4 / 3; } }
.split-copy .hero-actions { justify-content: flex-start; }

'''
c = c[:a] + gifts + c[b:]
c = c.replace('/* Photo frames', '@media (max-width: 559px) { .logo-mark { font-size: var(--t-25); } }\n\n/* Photo frames', 1)
open(P + 'public/ambiance.css', 'w', encoding='utf-8').write(c)

h = open(P + 'public/index.html', encoding='utf-8').read()
h = h.replace('<span class="logo-mark">Ambiance</span>', '<span class="logo-mark">Ambiance Creative</span>')
h = h.replace('aria-label="Ambiance Inspired, home"', 'aria-label="Ambiance Creative, home"')
a = h.index('</ul>\n        <div class="shop-more"')
p4 = '''  <li class="product" data-reveal style="--d:0.24s">
            <div class="frame"><img src="./images/amb-05737.webp" width="1333" height="2000" loading="lazy" alt="A clear glass tumbler printed with a gold Navajo design, with a bamboo lid and glass straw"></div>
            <div class="product-body"><h3>Navajo Design Tumbler</h3><p>16 oz glass with a bamboo lid and straw.</p></div>
            <div class="product-foot"><span class="price">$10</span><a class="btn btn--sm js-shop" href="#shop" aria-label="Shop the Navajo Design Tumbler">Shop</a></div>
          </li>
        '''
h = h[:a] + p4 + h[a:]
a = h.index('<section class="section is-dark" id="gifts">')
b = h.index('</section>', a) + len('</section>')
g = '''<section class="section is-dark" id="gifts">
      <div class="wrap gifts">
        <figure class="gifts-media" data-reveal>
          <div class="frame"><img data-parallax src="./images/amb-05828.webp" width="2000" height="1333" loading="lazy" alt="Two women packing a gift box with a candle and a tumbler at a table in an orchard"></div>
        </figure>
        <div class="gifts-copy">
          <p class="eyebrow" data-reveal>Gift boxes for businesses and teams</p>
          <h2 class="display" data-reveal style="--d:0.08s">Say thank you the way people remember.</h2>
          <p class="lead" data-reveal style="--d:0.14s">Thank your clients and your team with something handmade. We pack it and write the card by hand.</p>
          <div class="tiers" data-reveal style="--d:0.2s">
            <div class="tier"><h3>Tier 1</h3><p>A 4 oz candle in copper or white, with a handwritten thank-you card.</p></div>
            <div class="tier"><h3>Tier 2</h3><p>A 6 oz candle in a scent you name, a tumbler with your logo, and a handwritten card.</p></div>
          </div>
          <a class="btn btn--light js-gift" href="#contact" data-reveal style="--d:0.26s">Request a gift box</a>
        </div>
      </div>
    </section>'''
h = h[:a] + g + h[b:]
open(P + 'public/index.html', 'w', encoding='utf-8').write(h)

j = open(P + 'public/ambiance.js', encoding='utf-8').read()
j = j.replace('      nav.classList.toggle("is-open", open);', '      nav.classList.toggle("is-open", open);\n      document.body.classList.toggle("menu-open", open);\n      if (open && header) { header.classList.remove("is-hidden"); }')
open(P + 'public/ambiance.js', 'w', encoding='utf-8').write(j)

y = open(P + 'config.yml', encoding='utf-8').read()
y = y.replace('    name: Ambiance\n', '    name: Ambiance Creative\n').replace('namePrimary: Ambiance\n', 'namePrimary: Ambiance Creative\n')
open(P + 'config.yml', 'w', encoding='utf-8').write(y)
print('ok')
