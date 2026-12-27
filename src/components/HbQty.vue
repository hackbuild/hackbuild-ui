<script setup lang="ts">
interface Props {
  min?: number
  max?: number
  /** What is being counted, for screen readers: 'Wrench bolo'. */
  label?: string
}

const props = withDefaults(defineProps<Props>(), {
  min: 1,
  max: 20,
  label: '',
})

/** How many. Stays between min and max. */
const model = defineModel<number>({ default: 1 })

function step(by: number) {
  model.value = Math.min(props.max, Math.max(props.min, model.value + by))
}
</script>

<template>
  <span class="hb-qty" role="group" :aria-label="props.label ? `How many, ${props.label}` : 'How many'">
    <button type="button" :disabled="model <= props.min" :aria-label="`One fewer ${props.label}`.trim()" @click="step(-1)">-</button>
    <output aria-live="polite">{{ model }}</output>
    <button type="button" :disabled="model >= props.max" :aria-label="`One more ${props.label}`.trim()" @click="step(1)">+</button>
  </span>
</template>
