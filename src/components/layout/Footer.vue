<script setup lang="ts">
import siteData from '../../../content/site/site.json';
import Divider from '../ui/Divider.vue';
import Icon from '../ui/Icon.vue';

interface SocialEntry {
  key: string;
  label: string;
  href: string;
  icon: string;
}

const socialList: SocialEntry[] = [
  { key: 'dribbble', label: 'Dribbble', href: siteData.social.dribbble, icon: 'dribbble' },
  { key: 'behance', label: 'Behance', href: siteData.social.behance, icon: 'behance' },
  { key: 'zcool', label: '站酷', href: siteData.social.zcool, icon: 'zcool' },
  { key: 'linkedin', label: 'LinkedIn', href: siteData.social.linkedin, icon: 'linkedin' },
  { key: 'email', label: 'Email', href: `mailto:${siteData.social.email}`, icon: 'mail' },
].filter((s) => s.href);

const footerLinks = [
  { label: '作品', href: '/portfolio' },
  { label: '关于', href: '/about' },
  { label: '服务', href: '/services' },
  { label: '博客', href: '/blog' },
];

const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="bg-[var(--color-bg-secondary)]">
    <div class="max-w-[var(--content-max)] mx-auto px-[var(--grid-margin)] py-20 lg:py-24">
      <!-- Top: 4-column grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        <!-- Col 1: Logo + intro -->
        <div class="sm:col-span-2 lg:col-span-1">
          <a href="/" class="inline-block text-lg font-semibold text-[var(--color-primary)] mb-4">
            {{ siteData.name }}
          </a>
          <p class="text-sm text-[var(--color-text-secondary)] leading-relaxed max-w-xs">
            {{ siteData.title }} — 为品牌注入灵魂，用设计创造价值。
          </p>
        </div>

        <!-- Col 2: Nav -->
        <div>
          <h4 class="text-sm font-medium text-[var(--color-text-primary)] mb-4">导航</h4>
          <ul class="space-y-3">
            <li v-for="link in footerLinks" :key="link.href">
              <a
                :href="link.href"
                class="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-150"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Col 3: Contact -->
        <div>
          <h4 class="text-sm font-medium text-[var(--color-text-primary)] mb-4">联系方式</h4>
          <ul class="space-y-3">
            <li>
              <a
                :href="`mailto:${siteData.social.email}`"
                class="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-150"
              >
                {{ siteData.social.email }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Col 4: Social -->
        <div>
          <h4 class="text-sm font-medium text-[var(--color-text-primary)] mb-4">社交</h4>
          <ul class="space-y-3">
            <li v-for="s in socialList" :key="s.key">
              <a
                :href="s.href"
                :aria-label="s.label"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors duration-150"
              >
                <span class="w-5 h-5 flex items-center justify-center rounded bg-[var(--color-border)] text-[var(--color-text-tertiary)] text-[10px] font-semibold">
                  {{ s.label.charAt(0) }}
                </span>
                {{ s.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Divider + copyright -->
      <Divider class="my-10" />
      <p class="text-xs text-[var(--color-text-tertiary)] text-center">
        &copy; {{ currentYear }} {{ siteData.name }}. All rights reserved.
      </p>
    </div>
  </footer>
</template>
