<script setup lang="ts">
import { HbSpecs } from '@hackbuild/ui'
import DemoSection from '../components/DemoSection.vue'
import PropsTable from '../components/PropsTable.vue'

const specs = [
  { term: 'Slide', detail: '40 mm across, 7 mm thick' },
  { term: 'Cord', detail: '4 mm braided leather' },
  { term: 'Material', detail: 'PETG, three colors' },
]
const code = `<HbSpecs :specs="[{ term: 'Slide', detail: '40 mm across, 7 mm thick' }]" />`
</script>

<template>
  <DemoSection
    title="Spec rows"
    note="Real sizes, real battery types, real ship times. Leave out anything not known yet."
    :code="code"
  >
    <div style="max-width: 460px"><HbSpecs :specs="specs" /></div>
  </DemoSection>

  <PropsTable :rows="[{ prop: 'specs', type: 'Array<{ term: string; detail: string }>', notes: 'required' }]" />
</template>
