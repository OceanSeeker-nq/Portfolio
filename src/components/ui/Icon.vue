<script setup lang="ts">
import { computed } from 'vue';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Menu, X, Sun, Moon, Languages, Mail, MapPin, Phone, Download, ExternalLink, type Component } from 'lucide-vue-next';

interface Props {
  name: string;
  size?: 16 | 20 | 24 | 32;
  strokeWidth?: number;
}

const props = withDefaults(defineProps<Props>(), { size: 24, strokeWidth: 1.5 });

const icons: Record<string, Component> = {
  'arrow-right': ArrowRight, 'arrow-up-right': ArrowUpRight,
  'chevron-left': ChevronLeft, 'chevron-right': ChevronRight,
  menu: Menu, x: X, sun: Sun, moon: Moon, languages: Languages,
  mail: Mail, 'map-pin': MapPin, phone: Phone, download: Download,
  'external-link': ExternalLink,
};

const icon = computed(() => icons[props.name]);
</script>

<template>
  <component :is="icon" v-if="icon" :size="size" :stroke-width="strokeWidth" class="shrink-0" style="color:inherit" />
  <span v-else class="text-xs text-[var(--color-text-tertiary)]">?</span>
</template>
