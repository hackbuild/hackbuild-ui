<script setup lang="ts">
interface Props {
  /** Two to five readings, low to high. The number is always printed. */
  levels: Array<string | number>
  /** What the numbers measure, for screen readers. */
  label?: string
}

const props = withDefaults(defineProps<Props>(), {
  label: 'Levels, low to high',
})
</script>

<template>
  <ul class="hb-levels" :aria-label="props.label">
    <li v-for="level in props.levels.slice(0, 5)" :key="level">{{ level }}</li>
  </ul>
</template>
