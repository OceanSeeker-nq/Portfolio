<script setup lang="ts">
interface Props { color?: string; class?: string }
withDefaults(defineProps<Props>(), { color: 'var(--color-bg-secondary)' });
</script>
<template>
  <span
    :style="{ background: $props.color }"
    :class="['inline-flex items-center h-6 px-3 rounded-full text-xs font-medium text-[var(--color-text-secondary)]', $props.class]"
  ><slot /></span>
</template>
