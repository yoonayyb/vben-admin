<script setup lang="ts">
// 从 packages 内导入正确组件

import { $t } from '@vben/locales';

import {
  Input,
  NumberField,
  NumberFieldContent,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@vben-core/shadcn-ui';

const firstName = defineModel<string>();

const lastName = defineModel<number>('lastName', { default: 2 });
const min = 0;
const max = 22;
const step = 1;
</script>

<template>
  <!-- 使用项目内 Input/NumberField，样式通过 Tailwind 控制 -->
  <!-- <Input
      v-model="firstName"
      placeholder="First name"
      class="w-full text-sm"
    /> -->
  <!-- 将 InputNumber 替换为 NumberField -->
  <!-- <NumberField
      v-model="lastName"
      placeholder="Last"
      class="w-full text-sm"
      :min="0"
    /> -->
  <div class="flex w-full flex-col gap-4">
    <Input
      v-model="firstName"
      placeholder="First name"
      class="w-full text-sm"
    />
    <div class="flex items-center gap-2">
      <NumberField
        v-model="lastName"
        :max="max"
        :min="min"
        :step="step"
        class="w-full"
      >
        <NumberFieldContent>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldContent>
      </NumberField>
      <span class="whitespace-nowrap text-xs text-muted-foreground">px</span>
    </div>
    <div class="text-xs text-muted-foreground">
      {{ $t('preferences.theme.fontSizeTip') }}
    </div>
  </div>
</template>

<style scoped>
/* 主要依赖 Tailwind，保留空样式块以便未来局部补充 */
</style>
