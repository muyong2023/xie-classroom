// Data for courses, teachers, testimonials, etc.
const CATEGORIES = [
  { id: 'all', zh: '全部课程', en: 'All Courses' },
  { id: 'classic', zh: '经典诵读', en: 'Classics' },
  { id: 'poetry', zh: '诗词鉴赏', en: 'Poetry' },
  { id: 'writing', zh: '写作进阶', en: 'Writing' },
  { id: 'calligraphy', zh: '书法艺术', en: 'Calligraphy' },
  { id: 'history', zh: '国学历史', en: 'History' },
  { id: 'kids', zh: '少儿启蒙', en: 'Kids' },
];

const COURSES = [
  {
    id: 'c1', cat: 'classic', char: '论', cover: 1, badge: '热门',
    title: '《论语》精读二十讲',
    sub: 'The Analects · Close Reading',
    desc: '从仁、礼、学、政四个主题切入，带你重读这部影响东亚两千年的经典。',
    teacher: '谢敬之', teacherAvatar: '敬',
    level: '中级', lessons: 20, hours: 30, students: 1284,
    rating: 4.9, price: 398, oldPrice: 598,
    tags: ['经典', '直播+回放']
  },
  {
    id: 'c2', cat: 'poetry', char: '诗', cover: 2, badge: '新课',
    title: '唐诗三百首 · 声律之美',
    sub: 'Tang Poetry · The Music of Words',
    desc: '以声律为线索，重新聆听盛唐的节奏感。每讲配以吟诵示范。',
    teacher: '林知秋', teacherAvatar: '知',
    level: '入门', lessons: 24, hours: 24, students: 2156,
    rating: 4.8, price: 288, oldPrice: 428,
    tags: ['吟诵', '适合全家']
  },
  {
    id: 'c3', cat: 'writing', char: '文', cover: 3, badge: null,
    title: '文言写作工坊',
    sub: 'Classical Chinese Writing Workshop',
    desc: '从仿写到自创，十二次精细化批改，让你真正写出像样的古文。',
    teacher: '周砚秋', teacherAvatar: '砚',
    level: '进阶', lessons: 12, hours: 24, students: 568,
    rating: 4.9, price: 688, oldPrice: null,
    tags: ['精批', '小班']
  },
  {
    id: 'c4', cat: 'calligraphy', char: '书', cover: 4, badge: '限时',
    title: '行书入门 · 从《圣教序》开始',
    sub: 'Running Script · Starting from Shengjiao Xu',
    desc: '不以临摹为目的，以理解结构与笔势为核心。配套毛笔礼盒可选。',
    teacher: '许云舟', teacherAvatar: '舟',
    level: '入门', lessons: 16, hours: 20, students: 892,
    rating: 4.7, price: 498, oldPrice: 698,
    tags: ['直播', '作业批改']
  },
  {
    id: 'c5', cat: 'history', char: '史', cover: 1, badge: null,
    title: '《史记》里的人物',
    sub: 'People in Records of the Grand Historian',
    desc: '司马迁笔下的帝王将相、游侠刺客。以人物为线，串起一部活的史记。',
    teacher: '谢敬之', teacherAvatar: '敬',
    level: '中级', lessons: 18, hours: 27, students: 1056,
    rating: 4.9, price: 368, oldPrice: null,
    tags: ['故事性强']
  },
  {
    id: 'c6', cat: 'kids', char: '蒙', cover: 2, badge: '家长首选',
    title: '《千字文》 · 孩子的第一本识字课',
    sub: 'Thousand Character Classic for Kids',
    desc: '把一千个不重复的字，讲成四十个有趣的小故事。适合 6–10 岁。',
    teacher: '林知秋', teacherAvatar: '知',
    level: '入门', lessons: 40, hours: 20, students: 3482,
    rating: 4.9, price: 228, oldPrice: 328,
    tags: ['少儿', '动画辅助']
  },
  {
    id: 'c7', cat: 'poetry', char: '宋', cover: 3, badge: null,
    title: '宋词十二家',
    sub: 'Twelve Masters of Song Ci',
    desc: '从柳永到姜夔，一人一讲，读尽婉约与豪放之间的万千可能。',
    teacher: '林知秋', teacherAvatar: '知',
    level: '中级', lessons: 12, hours: 18, students: 756,
    rating: 4.8, price: 268, oldPrice: null,
    tags: ['词牌', '鉴赏']
  },
  {
    id: 'c8', cat: 'classic', char: '庄', cover: 4, badge: null,
    title: '《庄子》逍遥读',
    sub: 'Wandering with Zhuangzi',
    desc: '不求甚解，但求意趣。以现代人视角进入庄子寓言的思想世界。',
    teacher: '周砚秋', teacherAvatar: '砚',
    level: '进阶', lessons: 15, hours: 22, students: 612,
    rating: 4.9, price: 328, oldPrice: 458,
    tags: ['思想', '哲学']
  },
];

const TEACHERS = [
  {
    id: 't1', avatar: '敬', avatarStyle: '',
    name: '谢敬之', en: 'Prof. Xie Jingzhi',
    title: '主讲老师 · 创始人',
    bio: '北大中文系博士，研究先秦两汉文献二十余年。课堂风格：深入浅出，故事与训诂并重。',
    courses: 12, students: '3.4k'
  },
  {
    id: 't2', avatar: '知', avatarStyle: 'gold',
    name: '林知秋', en: 'Ms. Lin Zhiqiu',
    title: '诗词主讲 · 吟诵专家',
    bio: '师承叶嘉莹先生，专攻唐诗宋词。擅长以吟诵带领学生感受韵律之美。',
    courses: 8, students: '5.1k'
  },
  {
    id: 't3', avatar: '砚', avatarStyle: 'ink',
    name: '周砚秋', en: 'Prof. Zhou Yanqiu',
    title: '写作主讲 · 作家',
    bio: '鲁迅文学奖得主。相信最好的写作老师，是让人重新爱上语言本身。',
    courses: 6, students: '1.8k'
  },
  {
    id: 't4', avatar: '舟', avatarStyle: 'qing',
    name: '许云舟', en: 'Master Xu Yunzhou',
    title: '书法主讲 · 中国美院',
    bio: '中国美术学院副教授，兰亭奖获得者。主张"先求其形，后得其神"的系统教学。',
    courses: 5, students: '2.2k'
  },
];

const TESTIMONIALS = [
  {
    text: '跟着谢老师读《论语》一年，发现它不是"应该怎么做人"的手册，而是一个鲜活的老师和一群各有脾气的学生。课堂的氛围也是如此。',
    name: '陈女士', meta: '北京 · 《论语》学员 · 连续两年'
  },
  {
    text: '孩子七岁，原本最不喜欢语文课。上了林老师的《千字文》，现在睡前非要自己背两段。我作为家长跟着听，也受益良多。',
    name: '王先生', meta: '上海 · 少儿课家长'
  },
  {
    text: '周老师的文言写作课批改得很狠。第一次作业退回来时几乎全是红字，但每一处都讲明了为什么。三个月后，我能自己写三百字的小传了。',
    name: '李先生', meta: '深圳 · 文言写作工坊'
  },
];

const NEWS = [
  { date: '2026.04.18', tag: '新课预告', title: '许云舟老师《草书赏析》课程将于五月开课', excerpt: '以怀素《自叙帖》为主线，辅以张旭、黄庭坚，系统呈现草书的演变与审美逻辑。' },
  { date: '2026.04.10', tag: '学员活动', title: '第八届"书以载道"线下雅集于杭州举办', excerpt: '来自全国的 120 位学员齐聚西泠，三日雅集，以字会友，以文传心。' },
  { date: '2026.03.28', tag: '媒体报道', title: '《中国新闻周刊》专访谢敬之：在线教育的温度从何而来', excerpt: '当技术能解决规模问题之后，真正难的是如何让课堂依然像课堂，而不是一场直播秀。' },
  { date: '2026.03.15', tag: '平台更新', title: 'v3.0 上线：新增笔记墨迹本功能', excerpt: '一边看回放，一边在右侧墨迹本手写批注，支持导出 PDF 与分享到学习圈。' },
];

const LESSONS = [
  { n: '壹', title: '导读：我们为什么还要读《论语》？', dur: '78 分钟', free: true },
  { n: '贰', title: '学而篇 · 学习的最初与最终', dur: '92 分钟', free: true },
  { n: '叁', title: '为政篇 · 治理与自治', dur: '88 分钟' },
  { n: '肆', title: '八佾篇 · 礼的日常与非常', dur: '85 分钟' },
  { n: '伍', title: '里仁篇 · 仁者的栖居', dur: '90 分钟' },
  { n: '陆', title: '公冶长篇 · 看见同时代的人', dur: '82 分钟' },
  { n: '柒', title: '雍也篇 · 君子与小人之别', dur: '89 分钟' },
  { n: '捌', title: '述而篇 · 孔子的自白', dur: '95 分钟' },
];

Object.assign(window, { CATEGORIES, COURSES, TEACHERS, TESTIMONIALS, NEWS, LESSONS });
