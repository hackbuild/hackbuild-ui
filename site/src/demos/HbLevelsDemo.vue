<script setup lang="ts">
import { HbLevels } from '@hackbuild/ui'
import DemoSection from '../components/DemoSection.vue'
import PropsTable from '../components/PropsTable.vue'

const code = `<HbLevels :levels="[2.5, 5, 10, 20, 40]" label="Light levels in milligauss" />`
</script>

<template>
  <DemoSection
    title="Levels"
    note="Field strength, green to red. These colours only ever mean a level, so they run low to high and the number is always printed on them."
    :code="code"
  >
    <HbLevels :levels="[2.5, 5, 10, 20, 40]" label="Light levels in milligauss" />
  </DemoSection>

  <PropsTable
    :rows="[
      { prop: 'levels', type: 'Array<string | number>', notes: 'two to five, low to high' },
      { prop: 'label', type: 'string', notes: 'what the numbers measure, for screen readers' },
    ]"
  />
</template>
