<script setup lang="ts">
export interface HbDocNavItem {
  label: string
  href: string
  /** A short word after the label, such as the package or the item count. */
  note?: string
}
export interface HbDocNavGroup {
  title: string
  items: HbDocNavItem[]
}

interface Props {
  groups: HbDocNavGroup[]
  /** The href of the page on screen; its link is marked current. */
  current?: string
  /** Accessible name of the nav. */
  label?: string
}

const props = withDefaults(defineProps<Props>(), {
  current: '',
  label: 'contents',
})

const emit = defineEmits<{
  /** A link was pressed, so a drawer holding the nav can close. */
  navigate: [href: string]
}>()
</script>

<template>
  <nav class="hb-docnav" :aria-label="props.label">
    <div v-for="g in props.groups" :key="g.title" class="hb-docnav-group">
      <h4 class="hb-docnav-title">{{ g.title }}</h4>
      <a
        v-for="item in g.items"
        :key="item.href"
        class="hb-docnav-link"
        :class="{ 'is-here': item.href === props.current }"
        :href="item.href"
        :aria-current="item.href === props.current ? 'page' : undefined"
        @click="emit('navigate', item.href)"
      >
        <span>{{ item.label }}</span>
        <span v-if="item.note" class="hb-docnav-note">{{ item.note }}</span>
      </a>
    </div>
  </nav>
</template>
