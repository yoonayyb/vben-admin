import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'line-md:beer-alt-filled-loop',
      order: 50,
      title: $t('page.news.title') ?? '新闻',
    },
    name: 'News',
    path: '/news',
    component: () => import('#/views/news/NewsList.vue'),
  },
];

export default routes;
