<script setup lang="ts">
interface Props { color?: string }
withDefaults(defineProps<Props>(), { color: 'var(--color-bg-secondary)' });
</script>
<template>
  <span :style="{ background: $props.color, color: 'var(--color-text-secondary)' }"
    class="inline-flex items-center h-6 px-3 rounded-full text-xs font-medium"><slot /></span>
</template>
