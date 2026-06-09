<script setup lang="ts">
import { useScrollReveal } from '../../composables/useScrollReveal';
import Button from '../ui/Button.vue';
import Icon from '../ui/Icon.vue';

interface Service {
  icon: string;
  name: string;
  description: string;
  startingPrice: string;
}

interface CTA {
  label: string;
  href: string;
}

interface Props {
  heading?: string;
  description?: string;
  items: Service[];
  cta?: CTA;
}

defineProps<Props>();

const { targetRef, revealed } = useScrollReveal();
</script>

<template>
  <section
    :id="'services'"
    ref="targetRef"
    class="px-[var(--grid-margin)] max-w-[var(--content-max)] mx-auto"
    style="padding-top: var(--section-gap); padding-bottom: var(--section-gap);"
  >
    <!-- Section heading -->
    <div
      :class="['text-center mb-16 transition-all duration-600 ease-out', revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5']"
      style="transition-property: opacity, transform;"
    >
      <h2 class="text-[var(--text-h2)] font-semibold text-[var(--color-primary)] mb-4">
        {{ heading }}
      </h2>
      <p v-if="description" class="text-[var(--text-body)] text-[var(--color-text-secondary)] max-w-[560px] mx-auto">
        {{ description }}
      </p>
    </div>

    <!-- Services grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div
        v-for="(service, i) in items"
        :key="service.name"
        :class="[
          'flex flex-col items-center text-center p-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] transition-all duration-600 ease-out',
          revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5',
        ]"
        :style="{ transitionDelay: `${i * 100}ms`, transitionProperty: 'opacity, transform' }"
      >
        <div class="w-14 h-14 rounded-xl bg-[var(--color-bg-secondary)] flex items-center justify-center mb-5">
          <Icon :name="service.icon" :size="28" class="text-[var(--color-accent)]" />
        </div>
        <h3 class="text-[var(--text-h4)] font-semibold text-[var(--color-text-primary)] mb-2">
          {{ service.name }}
        </h3>
        <p class="text-[var(--text-small)] text-[var(--color-text-secondary)] mb-5 leading-relaxed">
          {{ service.description }}
        </p>
        <span class="text-[var(--text-small)] font-medium text-[var(--color-accent)] mt-auto">
          {{ service.startingPrice }}
        </span>
      </div>
    </div>

    <!-- CTA -->
    <div class="text-center mt-12" v-if="cta">
      <Button variant="outline" size="lg" :href="cta.href">
        {{ cta.label }}
      </Button>
    </div>
  </section>
</template>

<style scoped>
.duration-600 { transition-duration: 600ms; }
</style>
