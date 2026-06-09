<script setup lang="ts">
import { computed, ref } from 'vue';
import FilterBar from '../shared/FilterBar.vue';
import ProjectCard from '../shared/ProjectCard.vue';
import { useScrollReveal } from '../../composables/useScrollReveal';

interface Project {
  title: string;
  category?: string;
  year?: number;
  cover: string;
  slug: string;
  summary?: string;
}

interface Props {
  projects: Project[];
}

const props = defineProps<Props>();

const activeCategory = ref('');

const allCategories = computed(() => props.projects.map((p) => p.category || ''));

const filtered = computed(() => {
  if (!activeCategory.value) return props.projects;
  return props.projects.filter((p) => p.category === activeCategory.value);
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
    <!-- FilterBar -->
    <div
      v-if="allCategories.length > 1"
      :class="['mb-12 transition-all duration-600 ease-out', revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5']"
      style="transition-property: opacity, transform;"
    >
      <FilterBar :categories="allCategories" v-model="activeCategory" />
    </div>

    <!-- Empty: no projects at all -->
    <p
      v-if="projects.length === 0"
      class="text-[var(--text-body)] text-[var(--color-text-tertiary)] text-center py-24"
    >
      还没有作品，敬请期待。
    </p>

    <!-- Empty: filter matched nothing -->
    <p
      v-else-if="filtered.length === 0"
      class="text-[var(--text-body)] text-[var(--color-text-tertiary)] text-center py-24"
    >
      该分类下暂无作品。
    </p>

    <!-- Project grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div
        v-for="(project, i) in filtered"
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
  </section>
</template>

<style scoped>
.duration-600 { transition-duration: 600ms; }
</style>
