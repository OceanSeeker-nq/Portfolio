<script setup lang="ts">
interface Props {
  date: string;
  company: string;
  jobRole: string;
  description: string;
  highlights?: string[];
  class?: string;
}

defineProps<Props>();
</script>

<template>
  <div class="relative pl-10 pb-12 border-l border-[var(--color-border)] last:pb-0 last:border-l-transparent">
    <!-- Dot -->
    <div class="absolute left-0 top-1 w-[7px] h-[7px] rounded-full bg-[var(--color-accent)] -translate-x-1/2" />

    <!-- Date -->
    <span class="text-xs font-medium text-[var(--color-text-tertiary)] tracking-wide uppercase">{{ date }}</span>

    <!-- Company + Role -->
    <h3 class="text-lg font-semibold text-[var(--color-text-primary)] mt-1">
      {{ company }} <span class="text-[var(--color-text-tertiary)] font-normal">/ {{ jobRole }}</span>
    </h3>

    <!-- Description -->
    <p class="text-sm text-[var(--color-text-secondary)] mt-2 leading-relaxed">{{ description }}</p>

    <!-- Highlights -->
    <ul v-if="highlights && highlights.length > 0" class="mt-3 space-y-1">
      <li v-for="h in highlights" :key="h" class="text-sm text-[var(--color-text-secondary)] flex items-start gap-2">
        <span class="text-[var(--color-accent)] mt-1 shrink-0">+</span>
        {{ h }}
      </li>
    </ul>
  </div>
</template>
