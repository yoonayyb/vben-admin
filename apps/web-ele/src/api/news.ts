// 简单的 mock 新闻 API（用于修复 '@/api/news' 导入缺失的错误）

export type NewsItem = {
  body: string;
  date?: string;
  id: number;
  title: string;
};

const mockData: NewsItem[] = [
  {
    id: 1,
    title: '系统公告：上线测试',
    body: '这是第一条示例新闻内容。',
    date: '2025-01-01',
  },
  {
    id: 2,
    title: '产品更新：新功能发布',
    body: '第二条示例新闻内容，介绍新功能。',
    date: '2025-02-15',
  },
  {
    id: 3,
    title: '维护通知：计划停机',
    body: '第三条示例新闻内容，说明维护安排。',
    date: '2025-03-10',
  },
];

export async function getNewsList(): Promise<NewsItem[]> {
  // 模拟异步请求（在真实项目中这里改为 fetch/axios 调用）
  return [...mockData];
}

export async function getNewsById(id: number): Promise<NewsItem | null> {
  const item = mockData.find((i) => i.id === Number(id)) ?? null;
  return item;
}
