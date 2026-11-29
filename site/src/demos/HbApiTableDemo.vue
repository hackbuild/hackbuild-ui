<script setup lang="ts">
import { HbApiTable } from '@hackbuild/ui'
import DemoSection from '../components/DemoSection.vue'

const rows = [
  { name: 'pick', type: 'ModelPick', required: true, doc: 'the slot this select fills' },
  { name: 'variant', type: "'card' | 'line'", default: "'card'", doc: 'a card with the list, or one line with a change button' },
  { name: 'go', type: 'boolean', default: 'true', doc: 'show the load button' },
]
const code = `<HbApiTable title="options" :rows="rows" />`
</script>

<template>
  <DemoSection title="Api table" note="Name, type, default and what it does. A required option says so after its name." :code="code">
    <HbApiTable title="options" :rows="rows" />
    <div style="margin-top: 12px"><HbApiTable title="events" :rows="[]" empty="no events" /></div>
  </DemoSection>
</template>
