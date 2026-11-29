<script setup lang="ts">
import HbDrawer from './HbDrawer.vue'

interface Props {
  /** Label of the button that opens the nav under 900 px. */
  navLabel?: string
}

const props = withDefaults(defineProps<Props>(), {
  navLabel: 'contents',
})

/** The nav drawer on a narrow screen. */
const open = defineModel<boolean>('open', { default: false })
</script>

<template>
  <div class="hb-docpage">
    <aside class="hb-docpage-side">
      <slot name="nav" />
    </aside>
    <div class="hb-docpage-main">
      <button type="button" class="hb-btn hb-btn-secondary hb-btn-sm hb-docpage-navbtn" :aria-expanded="open" @click="open = true">{{ props.navLabel }}</button>
      <slot />
    </div>
    <HbDrawer v-model="open" side="left" :title="props.navLabel">
      <div @click="(e) => { if ((e.target as HTMLElement).closest('a')) open = false }">
        <slot name="nav" />
      </div>
    </HbDrawer>
  </div>
</template>
