<script setup lang="ts">
import { ref } from 'vue'
import { HbQty } from '@hackbuild/ui'
import DemoSection from '../components/DemoSection.vue'
import PropsTable from '../components/PropsTable.vue'

const n = ref(1)
const code = `<HbQty v-model="n" label="Wrench bolo" :max="20" />`
</script>

<template>
  <DemoSection
    title="Quantity"
    note="Two 44 px squares and the count between them. The count is announced as it changes, and each button stops at its end of the range."
    :code="code"
  >
    <HbQty v-model="n" label="Wrench bolo" :max="20" />
  </DemoSection>

  <PropsTable
    :rows="[
      { prop: 'v-model', type: 'number', default: '1' },
      { prop: 'min', type: 'number', default: '1' },
      { prop: 'max', type: 'number', default: '20' },
      { prop: 'label', type: 'string', notes: 'what is being counted, for screen readers' },
    ]"
  />
</template>
