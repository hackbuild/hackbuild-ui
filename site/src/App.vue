<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { HbHeader, HbToaster } from '@hackbuild/ui'
import LookSwitch from './components/LookSwitch.vue'

const route = useRoute()
const bare = computed(() => Boolean(route.meta.bare))

const nav = [
  { label: 'home', to: '/' },
  { label: 'components', to: '/components' },
  { label: 'guidelines', to: '/guidelines' },
  { label: 'tokens', to: '/tokens' },
  { label: 'shop', to: '/shop' },
  { label: 'look', to: '/look' },
  { label: 'icons', to: '/icons' },
  { label: 'brand', to: '/brand' },
  { label: 'demos', to: '/demos' },
]

const vanillaHref = `${import.meta.env.BASE_URL}vanilla.html`

function isHere(to: string) {
  if (to === '/') return route.path === '/'
  return route.path.startsWith(to)
}
</script>

<template>
  <template v-if="bare">
    <router-view />
  </template>
  <template v-else>
    <HbHeader ink title="hack" accent=".build" tagline="make things. break things. repeat.">
      <LookSwitch />
    </HbHeader>
    <nav class="hb-tabs is-ink">
      <router-link
        v-for="item in nav"
        :key="item.to"
        :to="item.to"
        class="hb-tab"
        :class="{ 'is-active': isHere(item.to) }"
      >
        {{ item.label }}
      </router-link>
      <a class="hb-tab" :href="vanillaHref">vanilla</a>
    </nav>
    <router-view />
    <HbToaster />
  </template>
</template>
