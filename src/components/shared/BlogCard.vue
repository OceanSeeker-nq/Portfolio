<script setup lang="ts">
interface Props {
  title: string;
  cover?: string;
  date: string;
  category: string;
  excerpt: string;
  slug: string;
  readingTime?: number;
  class?: string;
}

defineProps<Props>();
</script>

<template>
  <a :href="`/blog/${slug}`" class="group block">
    <!-- Cover image (optional) -->
    <div v-if="cover" class="overflow-hidden rounded-lg bg-[var(--color-bg-secondary)] aspect-[16/9] mb-4">
      <img
        :src="cover"
        :alt="title"
        class="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
        loading="lazy"
      />
    </div>

    <!-- Meta -->
    <div class="flex items-center gap-3 text-xs text-[var(--color-text-tertiary)] mb-2">
      <span>{{ category }}</span>
      <span class="opacity-40">|</span>
      <span>{{ date }}</span>
      <span v-if="readingTime" class="opacity-40">|</span>
      <span v-if="readingTime">{{ readingTime }} 分钟阅读</span>
    </div>

    <!-- Title -->
    <h3 class="text-lg font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors duration-150 mb-2">
      {{ title }}
    </h3>

    <!-- Excerpt -->
    <p class="text-sm text-[var(--color-text-secondary)] line-clamp-2 leading-relaxed">
      {{ excerpt }}
    </p>
  </a>
</template>
