<script setup lang="ts">
interface Props {
  platform: string;
  href: string;
  class?: string;
}

defineProps<Props>();

const platforms: Record<string, { label: string; color: string }> = {
  dribbble:  { label: 'Dribbble',  color: '#EA4C89' },
  behance:   { label: 'Behance',   color: '#1769FF' },
  zcool:     { label: '站酷',       color: '#FFCC00' },
  linkedin:  { label: 'LinkedIn',  color: '#0A66C2' },
  twitter:   { label: 'Twitter',   color: '#1DA1F2' },
  github:    { label: 'GitHub',    color: '#333333' },
  instagram: { label: 'Instagram', color: '#E4405F' },
  email:     { label: 'Email',     color: '#0066FF' },
};
</script>

<template>
  <a
    v-if="platforms[platform]"
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
    class="inline-flex items-center gap-2.5 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-150"
  >
    <span
      class="w-2 h-2 rounded-full shrink-0"
      :style="{ background: platforms[platform].color }"
    />
    {{ platforms[platform].label }}
  </a>
</template>
