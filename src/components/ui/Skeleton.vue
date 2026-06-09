<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  variant?: 'text' | 'title' | 'rect' | 'circle';
  width?: string | number;
  height?: string | number;
  class?: string;
}

const props = withDefaults(defineProps<Props>(), { variant: 'text' });

const variantClasses: Record<string, string> = {
  text:   'w-full h-4 rounded',
  title:  'w-[60%] h-7 rounded',
  rect:   'w-full rounded-lg aspect-video',
  circle: 'w-32 h-32 rounded-full',
};

const hasCustomSize = computed(() => props.width !== undefined || props.height !== undefined);

const inlineStyle = computed(() => {
  if (!hasCustomSize.value) return undefined;
  const style: Record<string, string> = {};
  if (props.width) style.width = typeof props.width === 'number' ? `${props.width}px` : props.width;
  if (props.height) style.height = typeof props.height === 'number' ? `${props.height}px` : props.height;
  return style;
});
</script>

<template>
  <div
    :style="inlineStyle"
    :class="[variantClasses[$props.variant!], props.class, 'bg-[var(--color-bg-secondary)] animate-shimmer']"
  />
</template>

<style scoped>
@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
.animate-shimmer {
  background: linear-gradient(90deg, var(--color-bg-secondary) 0%, var(--color-border) 50%, var(--color-bg-secondary) 100%);
  background-size: 200% 100%;
  animation: shimmer 1.5s ease-in-out infinite;
}
</style>
