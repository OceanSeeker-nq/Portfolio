<script setup lang="ts">
interface Props {
  title: string;
  category?: string;
  year?: number;
  cover: string;
  slug: string;
  summary?: string;
  class?: string;
}

defineProps<Props>();
</script>

<template>
  <a
    :href="`/portfolio/${slug}`"
    class="group block"
  >
    <!-- Cover image -->
    <div class="overflow-hidden rounded-lg bg-[var(--color-bg-secondary)] aspect-[4/3] mb-4">
      <img
        :src="cover"
        :alt="title"
        class="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
        loading="lazy"
      />
    </div>

    <!-- Meta -->
    <div class="flex items-center gap-3 text-xs text-[var(--color-text-tertiary)] mb-1">
      <span v-if="category">{{ category }}</span>
      <span v-if="category && year" class="opacity-40">|</span>
      <span v-if="year">{{ year }}</span>
    </div>

    <!-- Title -->
    <h3 class="text-lg font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors duration-150">
      {{ title }}
    </h3>

    <!-- Summary -->
    <p v-if="summary" class="text-sm text-[var(--color-text-secondary)] mt-2 line-clamp-2 leading-relaxed">
      {{ summary }}
    </p>
  </a>
</template>
