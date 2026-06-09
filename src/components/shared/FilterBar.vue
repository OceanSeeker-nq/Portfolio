<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  categories: string[];
  modelValue?: string;
}

const props = withDefaults(defineProps<Props>(), { modelValue: '' });
const emit = defineEmits<{ 'update:modelValue': [value: string] }>();

const uniqueCategories = computed(() => {
  const seen = new Set<string>();
  return props.categories.filter((c) => {
    if (!c || seen.has(c)) return false;
    seen.add(c);
    return true;
  });
});

function select(cat: string) {
  emit('update:modelValue', cat === props.modelValue ? '' : cat);
}
</script>

<template>
  <div class="flex flex-nowrap gap-2 overflow-x-auto pb-2 -mx-2 px-2 scrollbar-hide">
    <button
      @click="select('')"
      :class="[
        'shrink-0 h-8 px-4 rounded-lg text-sm transition-colors duration-150',
        !modelValue
          ? 'bg-[var(--color-accent)] text-white'
          : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:bg-[var(--color-border)]',
      ]"
    >
      全部
    </button>
    <button
      v-for="cat in uniqueCategories"
      :key="cat"
      @click="select(cat)"
      :class="[
        'shrink-0 h-8 px-4 rounded-lg text-sm transition-colors duration-150',
        modelValue === cat
          ? 'bg-[var(--color-accent)] text-white'
          : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:bg-[var(--color-border)]',
      ]"
    >
      {{ cat }}
    </button>
  </div>
</template>

<style scoped>
.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
.scrollbar-hide::-webkit-scrollbar { display: none; }
</style>
