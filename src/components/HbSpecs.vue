<script setup lang="ts">
export interface HbSpec {
  term: string
  detail: string
}

interface Props {
  /** Real sizes, real materials. Leave out what is not known yet. */
  specs: HbSpec[]
}

const props = defineProps<Props>()
</script>

<template>
  <dl class="hb-specs">
    <div v-for="spec in props.specs" :key="spec.term">
      <dt>{{ spec.term }}</dt>
      <dd>{{ spec.detail }}</dd>
    </div>
  </dl>
</template>
