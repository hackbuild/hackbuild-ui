<script setup lang="ts">
import { HbDemo, HbDocNav, HbDocPage } from '@hackbuild/ui'
import DemoSection from '../components/DemoSection.vue'

const groups = [
  { title: 'start', items: [{ label: 'model select', href: '#parts-model-select', note: 'ai-views' }] },
  { title: 'talk', items: [{ label: 'chat pane', href: '#parts-chat-pane' }, { label: 'chat list', href: '#parts-chat-list' }] },
  { title: 'see', items: [{ label: 'frame view', href: '#parts-frame-view' }] },
]
const code = `<HbDocPage>
  <template #nav><HbDocNav :groups="groups" :current="here" /></template>
  <h1 class="hb-display">model select</h1>
  <HbDemo title="running alone" fixture>...</HbDemo>
</HbDocPage>`
</script>

<template>
  <DemoSection title="Doc page" note="The nav sits beside the page and sticks; under 900 px it moves into a left drawer behind one button. Links close the drawer." :code="code">
    <HbDocPage>
      <template #nav><HbDocNav :groups="groups" current="#parts-chat-pane" /></template>
      <h2 class="hb-display" style="margin: 0">chat pane</h2>
      <HbDemo title="running alone" note="a thread of made up lines." fixture>
        <p class="hb-hint">the part mounts here.</p>
      </HbDemo>
    </HbDocPage>
  </DemoSection>
</template>
