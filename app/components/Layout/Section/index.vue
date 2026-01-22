<script setup lang="ts">
/**
 * BaseSection - Full-viewport section using subgrid
 *
 * Inherits the parent MastMain's 18-column grid lines using CSS subgrid.
 * Spans 12 rows (1 viewport height) for full-screen sections.
 * Child GridItem elements position themselves on these inherited grid lines.
 *
 * @prop {boolean} fullHeight - Optional min-height safety net
 */
interface Props {
  fullHeight?: boolean
}

withDefaults(defineProps<Props>(), {
  fullHeight: false,
})
</script>

<template>
  <section class="basesection" :class="{ 'min-h-svh': fullHeight }">
    <slot />
  </section>
</template>
