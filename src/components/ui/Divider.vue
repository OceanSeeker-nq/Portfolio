<script setup lang="ts">
interface Props { label?: string; vertical?: boolean }
defineProps<Props>();
</script>
<template>
  <div v-if="$props.vertical" class="w-px bg-[var(--color-border)] self-stretch shrink-0" />
  <div v-else-if="$props.label" class="flex items-center gap-6">
    <span class="flex-1 h-px bg-[var(--color-border)]" />
    <span class="text-sm text-[var(--color-text-tertiary)] shrink-0">{{ $props.label }}</span>
    <span class="flex-1 h-px bg-[var(--color-border)]" />
  </div>
  <div v-else class="h-px bg-[var(--color-border)] w-full" />
</template>
