<script setup lang="ts">
interface Props { active?: boolean; class?: string }
withDefaults(defineProps<Props>(), { active: false });
</script>
<template>
  <button :class="['inline-flex items-center h-8 px-4 rounded-lg text-sm transition-colors duration-150', $props.active ? 'bg-[var(--color-accent)] text-white' : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:bg-[var(--color-border)]', $props.class]">
    <slot />
  </button>
</template>
