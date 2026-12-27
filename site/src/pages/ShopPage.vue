<script setup lang="ts">
import { ref } from 'vue'
import {
  HbButton, HbChip, HbField, HbFold, HbHangTag, HbInput, HbLevels, HbPanel, HbQty, HbShell, HbSpecs,
} from '@hackbuild/ui'
import CodeBlock from '../components/CodeBlock.vue'

const usage = `import '@virgilvox/hackbuild-ui/styles.css'
import '@virgilvox/hackbuild-ui/shop.css'

<body class="hb hb-shop">`

const face = `/* the paid heading face, in a site that holds a licence for it */
@font-face{
  font-family:'Thrash Punks';
  src:url('/fonts/thrash-punks.woff2') format('woff2');
  font-display:swap;
}`

const rules = [
  'The product is the loudest thing on screen. Show it as an object you can turn.',
  'Paper, ink and one pink. Color past that belongs to the products and the five levels.',
  'Edges are straight and 2 px thick. Corners are square, or cut at 45 degrees.',
  'Shadows are solid and offset, down and to the right.',
  'One pink button per view.',
  'Two faces. Thrash Punks for names and big headings, never under 26 px. Plex Mono for everything else, never under 12 px.',
  'Light only.',
]

const paper = [
  ['--hb-paper', 'page'], ['--hb-paper-sunk', 'quiet fill, disabled'], ['--hb-paper-raised', 'tags, inputs, forms'], ['--hb-ink', 'text, lines, shadows, the dark band'], ['--hb-ink-2', 'second level text'], ['--hb-paper-rule', 'dashed rules'],
  ['--hb-pink', 'fills only, ink text on it'], ['--hb-pink-ink', 'links and pink text on paper'], ['--hb-pink-lit', 'pink text on the ink band'], ['--hb-board', 'pegboard'], ['--hb-hole', 'its holes'], ['--hb-shade', 'the shadow a product drops'],
]

const kinds = ['Everything', 'Electronics', 'Wear', 'Carry']
const kind = ref(kinds[0])
const n = ref(1)
const mail = ref('you@')
</script>

<template>
  <div class="hb-shop">
    <HbShell class="site-main shop-page">
      <h1 class="hb-title">Shop mode.</h1>
      <p class="hb-soft shop-lead">
        How shop.hack.build looks, as a mode over the same parts. Import one more
        stylesheet and add one class. The switch in the bar above turns it on for
        this whole site, so every part can be seen both ways.
      </p>
      <CodeBlock :code="usage" />

      <section><h2>Rules</h2><ul class="shop-rules"><li v-for="r in rules" :key="r">{{ r }}</li></ul></section>

      <section>
        <h2>Color</h2>
        <div class="tok-grid">
          <div v-for="[token, use] in paper" :key="token" class="shop-swatch">
            <i :style="{ background: `var(${token})` }" /><b>{{ token }}</b><span class="hb-small">{{ use }}</span>
          </div>
        </div>
        <HbLevels :levels="[2.5, 5, 10, 20, 40]" />
      </section>

      <section>
        <h2>The wall</h2>
        <div class="hb-pegs shop-wall">
          <HbHangTag size="lg" name="SENSELET" price="$49" line="A pendant that senses EMF like a K-II and electric fields like a REM pod." note="Ships in about 4 to 6 weeks." :level="3">
            <template #action><HbButton variant="go" size="sm">Preorder</HbButton></template>
          </HbHangTag>
          <HbHangTag name="Wrench bolo" price="$28" line="The hack.build mark on braided cord, with its wrench for tips." :level="3">
            <template #action><HbButton size="sm">Add to cart</HbButton></template>
          </HbHangTag>
        </div>
      </section>

      <section>
        <h2>Parts</h2>
        <div class="demo-row">
          <HbButton variant="go">Preorder</HbButton><HbButton>Add to cart</HbButton>
          <HbButton size="sm">Email me</HbButton><HbButton disabled>Sold out</HbButton>
        </div>
        <div class="demo-row">
          <HbChip v-for="k in kinds" :key="k" :model-value="kind === k" @click="kind = k">{{ k }}</HbChip>
        </div>
        <div class="demo-grid">
          <HbPanel>
            <HbField label="Email" for="shop-mail" error="That email is missing something. Check it and try again.">
              <HbInput id="shop-mail" v-model="mail" type="email" invalid />
            </HbField>
          </HbPanel>
          <div class="demo-col">
            <HbQty v-model="n" label="Wrench bolo" />
            <HbSpecs :specs="[{ term: 'Size', detail: '22 x 53 mm' }, { term: 'Power', detail: 'One CR1220 coin cell' }]" />
          </div>
        </div>
        <div>
          <HbFold summary="When does my preorder ship?">SENSELET preorders ship in about 4 to 6 weeks.</HbFold>
          <HbFold summary="What does shipping cost?">The rates come from the shop settings.</HbFold>
        </div>
      </section>

      <section>
        <h2>The heading face</h2>
        <p class="hb-soft">
          Thrash Punks by Wingsart Studio is a paid font, so this package names it and
          does not ship it. Without it headings fall back to Permanent Marker, which is
          what this page shows. A site that holds a licence declares the face itself.
        </p>
        <CodeBlock :code="face" />
      </section>
    </HbShell>
  </div>
</template>
