<script setup lang="ts">
import { HbButton, HbHangTag } from '@hackbuild/ui'
import DemoSection from '../components/DemoSection.vue'
import PropsTable from '../components/PropsTable.vue'

const code = `<HbHangTag
  size="lg" name="SENSELET" href="/senselet" price="$49"
  line="A pendant that senses EMF like a K-II and electric fields like a REM pod."
  note="Ships in about 4 to 6 weeks."
>
  <template #action><HbButton variant="go" size="sm">Preorder</HbButton></template>
</HbHangTag>`
</script>

<template>
  <DemoSection
    title="Hang tag"
    note="Name, one line, price, one button. The top corners are cut 16 px and the shadow is a filter on the wrapper. One tag on a wall is large: the thing being launched."
    :code="code"
  >
    <div class="hb-pegs demo-grid" style="padding: 32px 24px 40px; align-items: end">
      <HbHangTag
        size="lg"
        name="SENSELET"
        href="#/shop"
        price="$49"
        line="A pendant that senses EMF like a K-II and electric fields like a REM pod."
        note="Ships in about 4 to 6 weeks."
        :level="3"
      >
        <template #action><HbButton variant="go" size="sm">Preorder</HbButton></template>
      </HbHangTag>
      <HbHangTag name="Wrench bolo" price="$28" line="The hack.build mark on braided cord, with its wrench for tips." :level="3">
        <template #action><HbButton size="sm">Add to cart</HbButton></template>
      </HbHangTag>
      <HbHangTag name="Laser cube" price="Coming soon" word line="A cube that draws with one laser." :level="3">
        <template #action><HbButton size="sm">Email me</HbButton></template>
      </HbHangTag>
    </div>
  </DemoSection>

  <PropsTable
    :rows="[
      { prop: 'name', type: 'string', notes: 'required' },
      { prop: 'line', type: 'string', notes: 'what it is, then what it does' },
      { prop: 'note', type: 'string', notes: 'a second line, such as when it ships' },
      { prop: 'price', type: 'string', notes: 'a price, or the words in its place' },
      { prop: 'word', type: 'boolean', default: 'false', notes: 'the price is words, set smaller' },
      { prop: 'href', type: 'string', notes: 'the name links here' },
      { prop: 'size', type: `'sm' | 'lg'`, default: `'sm'` },
      { prop: 'level', type: '2 | 3 | 4', default: '2', notes: 'heading level of the name' },
    ]"
  />
</template>
