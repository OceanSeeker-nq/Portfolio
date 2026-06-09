<script setup lang="ts">
import { ref } from 'vue';
import { useScroll } from '../../composables/useScroll';
import { useTheme } from '../../composables/useTheme';
import Button from '../ui/Button.vue';
import Icon from '../ui/Icon.vue';

interface Props {
  logo?: string;
  links?: { label: string; href: string }[];
  cta?: { label: string; href: string };
}

withDefaults(defineProps<Props>(), {
  logo: '/images/logo.svg',
  links: () => [
    { label: '作品', href: '/portfolio' },
    { label: '关于', href: '/about' },
    { label: '服务', href: '/services' },
    { label: '博客', href: '/blog' },
    { label: '联系', href: '/contact' },
  ],
  cta: () => ({ label: '免费咨询', href: '/contact' }),
});

const { isScrolled } = useScroll(10);
const { isDark, toggle: toggleTheme } = useTheme();

const mobileOpen = ref(false);
function closeMobile() {
  mobileOpen.value = false;
}
</script>

<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out',
      isScrolled
        ? 'h-16 bg-[var(--color-bg)]/95 backdrop-blur-[12px] border-b border-[var(--color-border)]'
        : 'h-20 bg-transparent',
    ]"
  >
    <nav class="h-full max-w-[var(--content-max)] mx-auto px-[var(--grid-margin)] flex items-center justify-between">
      <!-- Logo -->
      <a href="/" class="shrink-0 transition-all duration-300 ease-out">
        <img
          :src="logo"
          alt="Logo"
          :class="['transition-all duration-300 ease-out', isScrolled ? 'h-6' : 'h-8']"
        />
      </a>

      <!-- Desktop nav links -->
      <ul class="hidden md:flex items-center gap-8">
        <li v-for="link in links" :key="link.href">
          <a
            :href="link.href"
            class="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-150"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>

      <!-- Desktop actions: theme toggle + CTA -->
      <div class="hidden md:flex items-center gap-4">
        <button
          @click="toggleTheme"
          class="w-10 h-10 flex items-center justify-center rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] transition-colors duration-150"
          aria-label="切换暗黑模式"
        >
          <Icon :name="isDark ? 'sun' : 'moon'" :size="20" />
        </button>
        <Button v-if="cta" variant="primary" size="sm" :href="cta.href">
          {{ cta.label }}
        </Button>
      </div>

      <!-- Mobile: theme + hamburger -->
      <div class="flex md:hidden items-center gap-2">
        <button
          @click="toggleTheme"
          class="w-10 h-10 flex items-center justify-center rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-150"
          aria-label="切换暗黑模式"
        >
          <Icon :name="isDark ? 'sun' : 'moon'" :size="20" />
        </button>
        <button
          @click="mobileOpen = !mobileOpen"
          class="w-10 h-10 flex items-center justify-center rounded-lg text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] transition-colors duration-150"
          aria-label="菜单"
        >
          <Icon :name="mobileOpen ? 'x' : 'menu'" :size="24" />
        </button>
      </div>
    </nav>

    <!-- Mobile overlay -->
    <Transition name="slide">
      <div
        v-if="mobileOpen"
        class="fixed inset-0 top-0 z-40 bg-[var(--color-bg)] md:hidden"
      >
        <div class="flex flex-col pt-24 px-[var(--grid-margin)] gap-2">
          <a
            v-for="link in links"
            :key="link.href"
            :href="link.href"
            @click="closeMobile"
            class="text-2xl text-[var(--color-text-primary)] py-3 hover:text-[var(--color-accent)] transition-colors duration-150"
          >
            {{ link.label }}
          </a>
          <div class="mt-8">
            <Button v-if="cta" variant="primary" size="lg" :href="cta.href" class="w-full">
              {{ cta.label }}
            </Button>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: transform 300ms ease-out;
}
.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}
</style>
