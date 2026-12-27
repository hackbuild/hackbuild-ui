<script setup lang="ts">
import { HbSeg } from '@hackbuild/ui'
import { look } from '../look'
</script>

<template>
  <HbSeg v-model="look" :options="[{ label: 'shop', value: 'shop' }, { label: 'tool', value: 'tool' }]" aria-label="look" />
</template>
