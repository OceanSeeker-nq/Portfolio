<script setup lang="ts">
import Icon from '../ui/Icon.vue';

interface Props {
  icon: string;
  label: string;
  value: string;
  href?: string;
  class?: string;
}

defineProps<Props>();
</script>

<template>
  <div class="flex items-center gap-3">
    <div class="w-10 h-10 rounded-lg bg-[var(--color-bg-secondary)] flex items-center justify-center shrink-0">
      <Icon :name="icon" :size="18" class="text-[var(--color-text-tertiary)]" />
    </div>
    <div class="min-w-0">
      <span class="text-xs text-[var(--color-text-tertiary)] block">{{ label }}</span>
      <a v-if="href" :href="href" class="text-sm text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors duration-150 truncate block">
        {{ value }}
      </a>
      <span v-else class="text-sm text-[var(--color-text-primary)] truncate block">{{ value }}</span>
    </div>
  </div>
</template>
