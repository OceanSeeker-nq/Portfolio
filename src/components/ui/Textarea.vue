<script setup lang="ts">
interface Props {
  label?: string; error?: string; hint?: string; required?: boolean;
  placeholder?: string; modelValue?: string; rows?: number;
  class?: string;
}
withDefaults(defineProps<Props>(), { rows: 4 });
const emit = defineEmits<{ 'update:modelValue': [value: string] }>();
</script>
<template>
  <div class="flex flex-col gap-2">
    <label v-if="$props.label" class="text-sm text-[var(--color-text-secondary)]">
      {{ $props.label }}<span v-if="$props.required" class="text-[var(--color-error)] ml-1">*</span>
    </label>
    <textarea
      :placeholder="$props.placeholder" :value="$props.modelValue" :required="$props.required" :rows="$props.rows"
      @input="emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
      :class="['min-h-[120px] p-4 rounded-lg border bg-[var(--color-bg)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] resize-y transition-shadow duration-150 focus:outline-none focus:border-[var(--color-accent)]', $props.error ? 'border-[var(--color-error)]' : 'border-[var(--color-border)]', $props.class]"
    />
    <span v-if="$props.error" class="text-xs text-[var(--color-error)]">{{ $props.error }}</span>
    <span v-else-if="$props.hint" class="text-xs text-[var(--color-text-tertiary)]">{{ $props.hint }}</span>
  </div>
</template>
