<script setup lang="ts">
import type { NewsItem } from '#/api/news';

import { onMounted, ref, watch } from 'vue';

// 使用项目统一 Page 组件（保留）
import { Page } from '@vben/common-ui';

// 将 Card 从 packages 内的 shadcn-ui 导入（packages/@core/ui-kit/shadcn-ui）
import { Card } from '@vben-core/shadcn-ui';

import { getNewsById, getNewsList } from '#/api/news';

import Item from './item.vue';

const list = ref<NewsItem[]>([]);
const selected = ref<NewsItem | null>(null);

async function load() {
  try {
    list.value = await getNewsList();
  } catch (error) {
    console.error('load news error:', error);
    list.value = [];
  }
}

async function select(item: NewsItem) {
  try {
    selected.value = await getNewsById(item.id);
  } catch (error) {
    console.error('load news detail error:', error);
    selected.value = item;
  }
}

onMounted(load);
const first = ref<string>('');
const last = ref<number>(2);
watch([first, last], ([newFirst, newLast]) => {
  console.warn('First name changed to:', newFirst);
  console.warn('Last name changed to:', newLast);
});
</script>

<template>
  <Page class="container mx-auto px-4" title="新闻">
    <template #description>
      <div class="mb-2 text-sm text-gray-500">项目统一的响应式新闻列表示例</div>
    </template>

    <!-- 使用项目内 Card 组件 -->
    <Card class="p-4">
      <!-- 改为 flex 布局：移动端竖排（默认），md 及以上横向 -->
      <div class="flex flex-col gap-4 md:flex-row md:space-x-4">
        <!-- 控件区：移动端 full，md 为 1/4 -->
        <div class="w-full md:w-1/4">
          <div class="h-full rounded-md bg-white p-3 dark:bg-gray-800">
            <h3
              class="mb-2 text-sm font-medium text-gray-800 dark:text-gray-100"
            >
              输入
            </h3>
            <Item v-model="first" v-model:last-name="last" />
          </div>
        </div>

        <!-- 列表区：移动端 full，md 为 1/4 -->
        <div class="w-full md:w-1/4">
          <div class="h-full rounded-md bg-white p-3 dark:bg-gray-800">
            <h3
              class="mb-2 text-sm font-medium text-gray-800 dark:text-gray-100"
            >
              新闻列表
            </h3>
            <ul class="divide-y divide-gray-100 dark:divide-gray-700">
              <li
                v-for="item in list"
                :key="item.id"
                class="py-2"
                @click="select(item)"
              >
                <button
                  class="w-full text-left text-sm text-blue-500 hover:underline"
                >
                  {{ item.title }}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <!-- 详情区：移动端 full，md 为 1/2 -->
        <div class="w-full md:w-1/2">
          <div class="h-full rounded-md bg-white p-3 dark:bg-gray-800">
            <h3
              class="mb-2 text-sm font-medium text-gray-800 dark:text-gray-100"
            >
              详情
            </h3>
            <div v-if="selected" class="space-y-2">
              <h4
                class="text-base font-semibold text-gray-900 dark:text-gray-50"
              >
                {{ selected.title }}
              </h4>
              <p
                class="text-sm leading-relaxed text-gray-600 dark:text-gray-300"
              >
                {{ selected.body }}
              </p>
            </div>
            <div v-else class="text-sm text-gray-500">
              请选择一条新闻以查看详情
            </div>
          </div>
        </div>
      </div>
    </Card>
  </Page>
</template>

<style scoped>
/* 主要使用 Tailwind，保留少量兼容样式（避免与全局冲突） */
</style>
