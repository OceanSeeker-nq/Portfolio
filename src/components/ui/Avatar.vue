<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  src?: string;
  alt?: string;
  size?: 32 | 48 | 96 | 128;
  name?: string;
  class?: string;
}

const props = withDefaults(defineProps<Props>(), { size: 48, alt: '' });

const initials = computed(() => props.name ? props.name.charAt(0).toUpperCase() : '');

const sizeClasses: Record<number, { container: string; text: string }> = {
  32:  { container: 'w-8 h-8', text: 'text-xs' },
  48:  { container: 'w-12 h-12', text: 'text-lg' },
  96:  { container: 'w-24 h-24', text: 'text-4xl' },
  128: { container: 'w-32 h-32', text: 'text-5xl' },
};

const cls = computed(() => sizeClasses[props.size] || sizeClasses[48]);
</script>

<template>
  <div
    :class="[cls.container, props.class]"
    class="rounded-full overflow-hidden border-2 border-[var(--color-bg)] bg-[var(--color-bg-secondary)] flex items-center justify-center shrink-0"
  >
    <img v-if="$props.src" :src="$props.src" :alt="$props.alt" class="w-full h-full object-cover" />
    <span v-else :class="cls.text" class="text-[var(--color-text-tertiary)] font-semibold">{{ initials }}</span>
  </div>
</template>
