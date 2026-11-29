<script setup lang="ts">
interface Props {
  /** The heading over the demo. */
  title?: string
  /** One plain line under the heading. */
  note?: string
  /** Mark the demo as running on made up data. */
  fixture?: boolean
  /** A dark well for a stage, a frame or a 3D view. */
  dark?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  title: '',
  note: '',
  fixture: false,
  dark: false,
})
</script>

<template>
  <section class="hb-demo">
    <div v-if="props.title || props.fixture || $slots.actions" class="hb-demo-head">
      <h3 v-if="props.title" class="hb-demo-title">{{ props.title }}</h3>
      <span v-if="props.fixture" class="hb-demo-fixture">fixture</span>
      <span class="hb-spacer" />
      <slot name="actions" />
    </div>
    <p v-if="props.note" class="hb-demo-note">{{ props.note }}</p>
    <div class="hb-demo-area" :class="{ 'is-dark': props.dark }">
      <slot />
    </div>
  </section>
</template>
