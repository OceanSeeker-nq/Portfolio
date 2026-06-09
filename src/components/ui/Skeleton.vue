<script setup lang="ts">
interface Props {
  variant?: 'text' | 'title' | 'rect' | 'circle';
  width?: string | number;
  height?: string | number;
}
withDefaults(defineProps<Props>(), { variant: 'text' });

const defaults: Record<string, { w: string; h: string; rounded: string }> = {
  text:   { w: '100%', h: '16px', rounded: 'rounded' },
  title:  { w: '60%', h: '28px', rounded: 'rounded' },
  rect:   { w: '100%', h: '0', rounded: 'rounded-lg' },
  circle: { w: '128px', h: '128px', rounded: 'rounded-full' },
};
</script>
<template>
  <div
    :style="{
      width: $props.width || defaults[$props.variant!].w,
      height: $props.variant === 'rect' ? undefined : ($props.height || defaults[$props.variant!].h),
      paddingBottom: $props.variant === 'rect' ? ($props.height || '56.25%') : undefined,
    }"
    :class="['bg-[var(--color-bg-secondary)] animate-shimmer', defaults[$props.variant!].rounded]"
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
