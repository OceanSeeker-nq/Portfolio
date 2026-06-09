<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  variant: 'display-xl' | 'display-l' | 'h1' | 'h2' | 'h3' | 'h4' | 'body-l' | 'body' | 'small' | 'caption';
  as?: string;
  color?: string;
  class?: string;
}

const props = withDefaults(defineProps<Props>(), { color: 'var(--color-text-primary)' });

const tagMap: Record<string, string> = {
  'display-xl': 'h1', 'display-l': 'h2', h1: 'h1', h2: 'h2', h3: 'h3', h4: 'h4',
  'body-l': 'p', body: 'p', small: 'span', caption: 'span',
};

const weights: Record<string, string> = {
  'display-xl': 'font-bold', 'display-l': 'font-bold',
  h1: 'font-semibold', h2: 'font-semibold', h3: 'font-semibold', h4: 'font-medium',
  'body-l': '', body: '', small: '', caption: '',
};

const sizeClass = computed(() => `text-[var(--text-${props.variant})]`);
</script>

<template>
  <component
    :is="props.as || tagMap[props.variant]"
    :style="{ color: props.color }"
    :class="[sizeClass, weights[props.variant], props.class]"
  >
    <slot />
  </component>
</template>
