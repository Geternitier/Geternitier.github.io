export const categories = {
  math: {
    name: '数学', english: 'Mathematics',
    description: '沿着定义、证明和反例追问形式背后的结构。',
    background: '#EFF6FF', color: '#1D4ED8',
  },
  ml: {
    name: '机器学习', english: 'Machine Learning',
    description: '从目标函数到可复现的实验，理解模型如何学会预测。',
    background: '#EEF2FF', color: '#4338CA',
  },
  politics: {
    name: '政治', english: 'Politics',
    description: '从国家能力与集体行动出发，观察制度如何形成和运转。',
    background: '#FEF2F2', color: '#B91C1C',
  },
  economics: {
    name: '经济', english: 'Economics',
    description: '读懂价格、激励与约束如何影响个人选择和宏观秩序。',
    background: '#FFFBEB', color: '#B45309',
  },
  history: {
    name: '历史', english: 'History',
    description: '把史料放回时间脉络，从地方细节重读长时段变迁。',
    background: '#F5F5F4', color: '#57534E',
  },
} as const;

export type Category = keyof typeof categories;
export const categoryKeys = Object.keys(categories) as Category[];

export const site = {
  name: 'geternitier',
  tagline: 'Into the Unknown · 格物与致知',
  description: '关于数学、机器学习、政治、经济与历史的个人学习笔记。',
  navigation: [
    { label: '首页', href: '/' },
    { label: '分类', href: '/categories/' },
  ],
  github: 'https://github.com/Geternitier',
  categories,
} as const;
