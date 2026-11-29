<script setup lang="ts">
import { HbButton, HbDemo } from '@hackbuild/ui'
import DemoSection from '../components/DemoSection.vue'

const code = `<HbDemo title="running alone" note="made up lines, no model loads." fixture>
  <ChatPane :thread="thread" />
</HbDemo>`
</script>

<template>
  <DemoSection title="Demo" note="A part running alone. fixture marks made up data; dark gives a stage or a frame a void well with no padding." :code="code">
    <div style="display: grid; gap: 16px">
      <HbDemo title="running alone" note="made up lines, no model loads." fixture>
        <HbButton variant="secondary">a part</HbButton>
      </HbDemo>
      <HbDemo title="on a stage" dark>
        <div style="aspect-ratio: 16 / 9" />
      </HbDemo>
    </div>
  </DemoSection>
</template>
