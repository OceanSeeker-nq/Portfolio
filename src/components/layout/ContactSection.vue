<script setup lang="ts">
import { ref, reactive, computed } from 'vue';
import ContactItem from '../shared/ContactItem.vue';
import SocialLink from '../shared/SocialLink.vue';
import Button from '../ui/Button.vue';
import Input from '../ui/Input.vue';
import Icon from '../ui/Icon.vue';

interface Social {
  dribbble?: string;
  behance?: string;
  zcool?: string;
  linkedin?: string;
  twitter?: string;
  instagram?: string;
  email?: string;
  wechat?: string;
}

interface Props {
  email?: string;
  social?: Social;
  formAction?: string;
  formMethod?: string;
}

const props = withDefaults(defineProps<Props>(), {
  email: 'hello@example.com',
  formMethod: 'POST',
});

const budgetOptions = [
  '5 千以下', '5 千 - 2 万', '2 万 - 5 万',
  '5 万 - 10 万', '10 万以上', '不确定',
];
const timelineOptions = ['尽快', '本月内', '1-3 个月', '3 个月以上', '暂未确定'];

const socialLinks = computed(() => {
  if (!props.social) return [];
  return Object.entries(props.social)
    .filter(([, v]) => v)
    .map(([k, v]) => ({ platform: k, href: v }));
});

const form = reactive({ name: '', email: '', company: '', message: '', budget: '', timeline: '' });
const errors = reactive({ name: '', email: '', message: '' });
const status = ref<'idle' | 'submitting' | 'success' | 'error'>('idle');

function validate(field: string) {
  switch (field) {
    case 'name':
      errors.name = form.name.trim() ? '' : '请输入姓名';
      break;
    case 'email':
      errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? '' : '请输入有效的邮箱地址';
      break;
    case 'message':
      errors.message = form.message.trim() ? '' : '请简述你的项目需求';
      break;
  }
}

const isValid = computed(() => form.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) && form.message.trim());

async function handleSubmit() {
  validate('name'); validate('email'); validate('message');
  if (!isValid.value) return;

  status.value = 'submitting';

  if (props.formAction) {
    try {
      const body = new FormData();
      body.append('name', form.name);
      body.append('email', form.email);
      if (form.company) body.append('company', form.company);
      body.append('message', form.message);
      if (form.budget) body.append('budget', form.budget);
      if (form.timeline) body.append('timeline', form.timeline);
      body.append('_subject', `新咨询：${form.name}`);

      await fetch(props.formAction, { method: props.formMethod, body });
      status.value = 'success';
    } catch {
      status.value = 'error';
    }
  } else {
    // Demo: simulate submission
    await new Promise((r) => setTimeout(r, 1000));
    status.value = 'success';
  }
}
</script>

<template>
  <section class="px-[var(--grid-margin)] max-w-[var(--content-max)] mx-auto" style="padding-top: var(--section-gap); padding-bottom: var(--section-gap);">
    <h1 class="text-[var(--text-h1)] font-semibold text-[var(--color-primary)] mb-16">联系我</h1>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
      <!-- Left: Contact info + social + virtual human -->
      <div class="space-y-10">
        <div class="space-y-4">
          <h2 class="text-[var(--text-h3)] font-semibold text-[var(--color-text-primary)] mb-6">联系方式</h2>
          <ContactItem
            v-if="email"
            icon="mail"
            label="邮箱"
            :value="email"
            :href="`mailto:${email}`"
          />
          <ContactItem
            icon="map-pin"
            label="位置"
            value="上海"
          />
          <ContactItem
            icon="phone"
            label="微信"
            value="zhangsheji_design"
          />
        </div>

        <!-- Social links -->
        <div v-if="socialLinks.length > 0" class="space-y-2">
          <h2 class="text-[var(--text-h4)] font-semibold text-[var(--color-text-primary)] mb-4">社交平台</h2>
          <SocialLink
            v-for="s in socialLinks"
            :key="s.platform"
            :platform="s.platform"
            :href="s.href"
          />
        </div>

        <!-- Virtual human placeholder -->
        <div class="hidden lg:block aspect-[3/4] rounded-2xl bg-[var(--color-bg-secondary)] flex items-center justify-center mt-10">
          <span class="text-sm text-[var(--color-text-tertiary)] p-8 text-center block">虚拟人</span>
        </div>
      </div>

      <!-- Right: Form -->
      <div>
        <!-- Success -->
        <div v-if="status === 'success'" class="bg-[var(--color-bg-secondary)] rounded-2xl p-10 text-center">
          <div class="w-16 h-16 rounded-full bg-[var(--color-accent)]/10 flex items-center justify-center mx-auto mb-6">
            <Icon name="mail" :size="28" class="text-[var(--color-accent)]" />
          </div>
          <h2 class="text-[var(--text-h3)] font-semibold text-[var(--color-text-primary)] mb-2">咨询已提交</h2>
          <p class="text-sm text-[var(--color-text-secondary)]">最快 24 小时内回复，请留意邮箱。</p>
          <Button variant="outline" size="md" class="mt-8" @click="status = 'idle'; form.name=''; form.email=''; form.company=''; form.message=''; form.budget=''; form.timeline=''">
            再发一条
          </Button>
        </div>

        <!-- Form -->
        <form v-else @submit.prevent="handleSubmit" class="space-y-6" novalidate>
          <Input
            label="姓名"
            placeholder="你的名字"
            :required="true"
            :error="errors.name"
            :model-value="form.name"
            @update:model-value="form.name = $event; validate('name')"
          />
          <Input
            label="邮箱"
            type="email"
            placeholder="you@example.com"
            :required="true"
            :error="errors.email"
            :model-value="form.email"
            @update:model-value="form.email = $event; validate('email')"
          />
          <Input
            label="公司/组织"
            placeholder="（选填）"
            :model-value="form.company"
            @update:model-value="form.company = $event"
          />
          <Input
            label="项目简述"
            placeholder="一句话描述你的需求"
            :required="true"
            :error="errors.message"
            :model-value="form.message"
            @update:model-value="form.message = $event; validate('message')"
          />

          <!-- Budget select -->
          <div class="flex flex-col gap-2">
            <label class="text-sm text-[var(--color-text-secondary)]">预算范围</label>
            <select
              v-model="form.budget"
              class="h-12 px-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-primary)] text-sm focus:outline-none focus:border-[var(--color-accent)] transition-shadow duration-150"
            >
              <option value="">请选择</option>
              <option v-for="b in budgetOptions" :key="b" :value="b">{{ b }}</option>
            </select>
          </div>

          <!-- Timeline select -->
          <div class="flex flex-col gap-2">
            <label class="text-sm text-[var(--color-text-secondary)]">时间规划</label>
            <select
              v-model="form.timeline"
              class="h-12 px-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-primary)] text-sm focus:outline-none focus:border-[var(--color-accent)] transition-shadow duration-150"
            >
              <option value="">请选择</option>
              <option v-for="t in timelineOptions" :key="t" :value="t">{{ t }}</option>
            </select>
          </div>

          <!-- Submit -->
          <Button
            variant="primary"
            size="lg"
            type="submit"
            :disabled="status === 'submitting'"
            :loading="status === 'submitting'"
            class="w-full"
          >
            提交咨询
          </Button>

          <!-- Error fallback -->
          <p v-if="status === 'error'" class="text-sm text-[var(--color-error)] text-center">
            提交失败，请稍后重试或直接发送邮件至 {{ email }}
          </p>
        </form>
      </div>
    </div>
  </section>
</template>
