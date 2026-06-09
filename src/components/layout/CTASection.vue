<script setup lang="ts">
import { useScrollReveal } from '../../composables/useScrollReveal';
import Button from '../ui/Button.vue';

interface Props {
  heading?: string;
  description?: string;
  cta?: { label: string; href: string };
}

withDefaults(defineProps<Props>(), {
  heading: '有项目想聊聊？',
  description: '无论是品牌升级、官网设计还是包装物料，都欢迎来聊聊你的想法。',
  cta: () => ({ label: '免费咨询', href: '/contact' }),
});

const { targetRef, revealed } = useScrollReveal();
</script>

<template>
  <section
    ref="targetRef"
    class="bg-[var(--color-bg-secondary)]"
  >
    <div
      :class="['max-w-[var(--content-max)] mx-auto px-[var(--grid-margin)] text-center transition-all duration-600 ease-out', revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5']"
      style="padding-top: var(--section-gap); padding-bottom: var(--section-gap); transition-property: opacity, transform;"
    >
      <h2 class="text-[var(--text-h2)] font-semibold text-[var(--color-primary)] mb-4">
        {{ heading }}
      </h2>
      <p class="text-[var(--text-body)] text-[var(--color-text-secondary)] max-w-[560px] mx-auto mb-10">
        {{ description }}
      </p>
      <Button variant="primary" size="lg" :href="cta.href">
        {{ cta.label }}
      </Button>
    </div>
  </section>
</template>

<style scoped>
.duration-600 { transition-duration: 600ms; }
</style>
