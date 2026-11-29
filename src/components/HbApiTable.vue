<script setup lang="ts">
import { computed } from 'vue'
import HbTable, { type HbTableColumn } from './HbTable.vue'

export interface HbApiRow {
  name: string
  type: string
  required?: boolean
  default?: string
  doc?: string
}

interface Props {
  rows: HbApiRow[]
  /** The label over the table: options, props, events, returns. */
  title?: string
  /** Shown when there are no rows. */
  empty?: string
}

const props = withDefaults(defineProps<Props>(), {
  title: 'options',
  empty: 'none',
})

const columns: HbTableColumn[] = [
  { key: 'name', label: 'name' },
  { key: 'type', label: 'type' },
  { key: 'default', label: 'default' },
  { key: 'doc', label: 'what it does' },
]

const tableRows = computed(() =>
  props.rows.map((r) => ({ name: r.required ? `${r.name} (required)` : r.name, type: r.type, default: r.default ?? '', doc: r.doc ?? '' })),
)
</script>

<template>
  <div class="hb-api">
    <div class="hb-label hb-api-title">{{ props.title }}</div>
    <HbTable v-if="tableRows.length" :columns="columns" :rows="tableRows" />
    <p v-else class="hb-hint">{{ props.empty }}</p>
  </div>
</template>
