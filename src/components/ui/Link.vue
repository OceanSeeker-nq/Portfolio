<script setup lang="ts">
interface Props { href: string; external?: boolean; underline?: boolean; class?: string }
withDefaults(defineProps<Props>(), { external: false, underline: false });
</script>
<template>
  <a :href="href" :rel="$props.external ? 'noopener noreferrer' : undefined" :target="$props.external ? '_blank' : undefined"
    :class="['inline-flex items-center gap-1 text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors duration-150', $props.underline ? 'underline underline-offset-4' : 'no-underline hover:underline hover:underline-offset-4', $props.class]">
    <slot /><span v-if="$props.external" class="text-xs opacity-60">↗</span>
  </a>
</template>
