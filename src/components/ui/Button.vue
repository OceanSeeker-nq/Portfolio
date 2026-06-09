<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'text';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  loading?: boolean;
  href?: string;
  class?: string;
}

withDefaults(defineProps<Props>(), { variant: 'primary', size: 'md' });

const variants: Record<string, string> = {
  primary:  'bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)] active:scale-[0.98]',
  secondary:'bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] hover:bg-[var(--color-border)] active:scale-[0.98]',
  ghost:    'bg-transparent text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]',
  outline:  'border border-[var(--color-border)] text-[var(--color-text-primary)] hover:border-[var(--color-text-primary)]',
  text:     'bg-transparent text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] !p-0',
};

const sizes: Record<string, string> = {
  sm: 'h-8 px-4 text-sm gap-1.5', md: 'h-10 px-6 text-base gap-2',
  lg: 'h-12 px-8 text-base gap-2', xl: 'h-14 px-10 text-lg gap-2.5',
};
</script>

<template>
  <component
    :is="$props.href ? 'a' : 'button'"
    :href="$props.href"
    :disabled="$props.disabled || $props.loading"
    :class="['inline-flex items-center justify-center font-medium rounded-lg transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] disabled:opacity-40 disabled:pointer-events-none select-none', variants[$props.variant!], sizes[$props.size!], $props.class]"
  >
    <svg v-if="$props.loading" class="animate-spin h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
    </svg>
    <slot />
  </component>
</template>
