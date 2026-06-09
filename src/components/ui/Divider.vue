<script setup lang="ts">
interface Props { label?: string; vertical?: boolean; class?: string }
defineProps<Props>();
</script>
<template>
  <div v-if="$props.vertical" :class="['w-px bg-[var(--color-border)] self-stretch shrink-0', $props.class]" />
  <div v-else-if="$props.label" class="flex items-center gap-6">
    <span :class="['flex-1 h-px bg-[var(--color-border)]', $props.class]" />
    <span class="text-sm text-[var(--color-text-tertiary)] shrink-0">{{ $props.label }}</span>
    <span :class="['flex-1 h-px bg-[var(--color-border)]', $props.class]" />
  </div>
  <div v-else :class="['h-px bg-[var(--color-border)] w-full', $props.class]" />
</template>
