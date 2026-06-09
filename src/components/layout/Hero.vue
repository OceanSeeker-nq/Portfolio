<script setup lang="ts">
import Button from '../ui/Button.vue';

interface Props {
  name: string;
  title: string;
  subtitle: string;
  ctaPrimary?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
}

withDefaults(defineProps<Props>(), {
  ctaPrimary: () => ({ label: '查看作品', href: '/portfolio' }),
  ctaSecondary: () => ({ label: '联系我', href: '/contact' }),
});
</script>

<template>
  <section
    class="flex flex-col lg:flex-row items-center gap-16 lg:gap-24 px-[var(--grid-margin)] max-w-[var(--content-max)] mx-auto"
    style="min-height: calc(100vh - 80px); padding-top: var(--section-gap); padding-bottom: var(--section-gap);"
  >
    <!-- Left: text -->
    <div class="flex-1 max-w-[640px]">
      <h1 class="text-[var(--text-display-xl)] font-bold text-[var(--color-primary)] leading-tight">
        {{ name }}
      </h1>
      <p class="text-[var(--text-body-l)] text-[var(--color-text-secondary)] mt-6 leading-relaxed">
        {{ subtitle }}
      </p>
      <div class="flex flex-wrap gap-4 mt-10">
        <Button variant="primary" size="lg" :href="ctaPrimary.href">
          {{ ctaPrimary.label }}
        </Button>
        <Button variant="outline" size="lg" :href="ctaSecondary.href">
          {{ ctaSecondary.label }}
        </Button>
      </div>
    </div>

    <!-- Right: virtual human placeholder -->
    <div class="flex-1 flex items-center justify-center">
      <div class="w-full max-w-[480px] aspect-[3/4] rounded-2xl bg-[var(--color-bg-secondary)] flex items-center justify-center">
        <span class="text-sm text-[var(--color-text-tertiary)]">
          {{ title }} · 虚拟人
        </span>
      </div>
    </div>
  </section>
</template>
