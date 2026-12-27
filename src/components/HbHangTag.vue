<script setup lang="ts">
interface Props {
  /** What it is called. */
  name: string
  /** One line: what it is, then what it does. */
  line?: string
  /** A second line, such as when it ships. */
  note?: string
  /** '$49', or the words that stand in for a price: 'Sold out'. */
  price?: string
  /** The price is words, set smaller. */
  word?: boolean
  /** The name links here. */
  href?: string
  /** lg is for the one thing being launched. */
  size?: 'sm' | 'lg'
  /** Heading level of the name. */
  level?: 2 | 3 | 4
}

const props = withDefaults(defineProps<Props>(), {
  line: undefined,
  note: undefined,
  price: undefined,
  word: false,
  href: undefined,
  size: 'sm',
  level: 2,
})
</script>

<template>
  <!-- Name, one line, price, one button. Hangs under a thing on the wall. -->
  <div class="hb-hang" :class="{ 'is-lg': props.size === 'lg' }">
    <div class="hb-hang-edge">
      <div class="hb-hang-face">
        <component :is="`h${props.level}`" class="hb-hang-name">
          <slot name="name">
            <a v-if="props.href" :href="props.href">{{ props.name }}</a>
            <template v-else>{{ props.name }}</template>
          </slot>
        </component>
        <p v-if="props.line" class="hb-hang-line">{{ props.line }}</p>
        <p v-if="props.note" class="hb-hang-note">{{ props.note }}</p>
        <slot />
        <div v-if="props.price || $slots.action" class="hb-hang-buy">
          <b v-if="props.price" class="hb-price" :class="{ 'is-word': props.word }">{{ props.price }}</b>
          <slot name="action" />
        </div>
      </div>
    </div>
  </div>
</template>
