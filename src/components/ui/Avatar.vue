<script setup lang="ts">
import { computed } from 'vue';
interface Props { src?: string; alt?: string; size?: 32 | 48 | 96 | 128; name?: string }
const props = withDefaults(defineProps<Props>(), { size: 48, alt: '' });
const initials = computed(() => props.name ? props.name.charAt(0).toUpperCase() : '');
</script>
<template>
  <div :style="{ width: `${$props.size}px`, height: `${$props.size}px` }"
    class="rounded-full overflow-hidden border-2 border-[var(--color-bg)] bg-[var(--color-bg-secondary)] flex items-center justify-center shrink-0">
    <img v-if="$props.src" :src="$props.src" :alt="$props.alt" class="w-full h-full object-cover" />
    <span v-else class="text-[var(--color-text-tertiary)] font-semibold" :style="{ fontSize: `${($props.size ?? 48) * 0.4}px` }">{{ initials }}</span>
  </div>
</template>
