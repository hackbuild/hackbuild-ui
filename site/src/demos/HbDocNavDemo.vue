<script setup lang="ts">
import { ref } from 'vue'
import { HbDocNav } from '@hackbuild/ui'
import DemoSection from '../components/DemoSection.vue'

const here = ref('#nav-chat-pane')
const groups = [
  { title: 'talk', items: [{ label: 'chat pane', href: '#nav-chat-pane', note: 'ai-views' }, { label: 'chat list', href: '#nav-chat-list', note: 'ai-views' }] },
  { title: 'move', items: [{ label: 'character stage', href: '#nav-character-stage', note: 'motion-views' }] },
]
const code = `<HbDocNav :groups="groups" :current="here" @navigate="(href) => (here = href)" />`
</script>

<template>
  <DemoSection title="Doc nav" note="Plain links in groups; the current page is pink with a rule on its left. A note after a label names the package." :code="code">
    <div style="max-width: 240px">
      <HbDocNav :groups="groups" :current="here" @navigate="(href: string) => (here = href)" />
    </div>
  </DemoSection>
</template>
