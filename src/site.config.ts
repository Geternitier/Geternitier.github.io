export const categories = {
  math: {
    name: '数学', english: 'Mathematics',
    description: '沿着定义、证明和反例追问形式背后的结构。',
    background: '#EFF6FF', color: '#1D4ED8',
  },
  cs: {
    name: '计算机科学', english: 'Computer Science',
    description: '从数字电路、存储层次到网络协议，逐层拆解现代计算系统的底层机理。',
    background: '#F0FDFA', color: '#0F766E',
  },
  politics: {
    name: '政治', english: 'Politics',
    description: '从国家能力与集体行动出发，观察制度如何形成和运转。',
    background: '#FEF2F2', color: '#B91C1C',
  },
  ml: {
    name: '机器学习', english: 'Machine Learning',
    description: '从目标函数到可复现的实验，理解模型如何学会预测。',
    background: '#EEF2FF', color: '#4338CA',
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

interface TopicMetadata {
  name: string;
  english: string;
  description: string;
}

export const topics: Readonly<Record<string, TopicMetadata>> = {
  general: { name: '综合笔记', english: 'General Notes', description: '该学科内跨专题的学习笔记。' },
  'advanced-algebra': { name: '高等代数', english: 'Advanced Algebra', description: '以线性方程组、矩阵与线性空间为主线的代数学基础笔记。' },
  undergraduate: { name: '本科', english: 'Undergraduate', description: '从集合与极限出发，梳理微积分、线性代数、解析几何、概率论与数理统计。' },
  'mathematical-analysis': { name: '数学分析', english: 'Mathematical Analysis', description: '实数、极限、微积分与级数收敛。' },
  'real-analysis': { name: '实分析', english: 'Real Analysis', description: '测度空间、勒贝格积分、收敛定理与 Lp 空间。' },
  probability: { name: '概率论与数理统计', english: 'Probability and Statistics', description: '随机变量、分布、极限定理与统计推断。' },
  'computer-networks': { name: '计算机网络', english: 'Computer Networks', description: '沿五层协议栈自底向上，梳理物理传输、介质访问、路由转发、可靠传输与应用层协议。' },
  'computer-systems': { name: '计算机系统', english: 'Computer Systems', description: '贯通数字电路、存储层次、指令流水线与操作系统，理解软硬件协同工作的底层机制。' },
  'data-structures': { name: '数据结构', english: 'Data Structures', description: '梳理线性表、树、图、查找与排序的核心结构、性质与算法实现。' },
  teaching: { name: '教学', english: 'Teaching', description: '按考研政治五科梳理基本理论、历史进程、思想道德与法治。' },
  optimization: { name: '优化理论', english: 'Optimization', description: '凸分析、迭代方法与非凸优化。' },
  'deep-learning': { name: '深度学习', english: 'Deep Learning', description: '表示学习、注意力机制与模型训练。' },
  'institutional-econ': { name: '制度经济学', english: 'Institutional Economics', description: '产权、交易费用与制度变迁。' },
};

export const site = {
  name: '四维法线的博客',
  description: '个人学习笔记与专题整理。',
  navigation: [
    { label: '首页', href: '/' },
    { label: '分类', href: '/categories/' },
  ],
  github: 'https://github.com/Geternitier',
  categories,
} as const;
