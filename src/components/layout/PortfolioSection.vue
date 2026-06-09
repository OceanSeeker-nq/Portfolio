<script setup lang="ts">
import { useScrollReveal } from '../../composables/useScrollReveal';
import ProjectCard from '../shared/ProjectCard.vue';
import Link from '../ui/Link.vue';

interface Project {
  title: string;
  category?: string;
  year?: number;
  cover: string;
  slug: string;
  summary?: string;
}

interface Props {
  heading?: string;
  projects: Project[];
}

withDefaults(defineProps<Props>(), {
  heading: '精选作品',
});

const { targetRef, revealed } = useScrollReveal();
</script>

<template>
  <section
    :id="'portfolio'"
    ref="targetRef"
    class="px-[var(--grid-margin)] max-w-[var(--content-max)] mx-auto"
    style="padding-top: var(--section-gap); padding-bottom: var(--section-gap);"
  >
    <!-- Section heading -->
    <h2
      :class="['text-[var(--text-h2)] font-semibold text-[var(--color-primary)] mb-12 transition-all duration-600 ease-out', revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5']"
      style="transition-property: opacity, transform;"
    >
      {{ heading }}
    </h2>

    <!-- Project grid -->
    <div
      v-if="projects.length > 0"
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      <div
        v-for="(project, i) in projects"
        :key="project.slug"
        :class="[
          'transition-all duration-600 ease-out',
          revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5',
        ]"
        :style="{ transitionDelay: `${i * 100}ms`, transitionProperty: 'opacity, transform' }"
      >
        <ProjectCard
          :title="project.title"
          :category="project.category"
          :year="project.year"
          :cover="project.cover"
          :slug="project.slug"
          :summary="project.summary"
        />
      </div>
    </div>

    <!-- Empty state -->
    <p
      v-else
      class="text-[var(--text-body)] text-[var(--color-text-tertiary)] text-center py-24"
    >
      还没有作品，敬请期待。
    </p>

    <!-- View all link -->
    <div class="mt-12 text-center" v-if="projects.length > 0">
      <Link href="/portfolio" underline>
        查看全部作品
      </Link>
    </div>
  </section>
</template>

<style scoped>
.duration-600 { transition-duration: 600ms; }
</style>
