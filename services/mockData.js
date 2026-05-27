const moodQuestions = [
  {
    id: 'mood',
    title: '今天的心情更接近哪一种？',
    options: ['有点累', '有点焦虑', '想被陪伴', '想变轻松']
  },
  {
    id: 'taste',
    title: '现在更想喝什么口感？',
    options: ['清爽茶香', '温热奶香', '果香微酸', '低糖轻负担']
  },
  {
    id: 'scene',
    title: '你今天来这里最想获得什么？',
    options: ['短暂安静', '拍照分享', '朋友小聚', '奖励自己']
  },
  {
    id: 'pet',
    title: '你想遇见哪种陪伴气质？',
    options: ['安静守护型', '活泼治愈型', '高冷观察型', '黏人撒娇型']
  }
]

const drinks = [
  {
    id: 'rainforest-jasmine',
    name: '雨林茉莉云雾',
    price: 29,
    tags: ['清爽', '低糖', '舒缓'],
    reason: '适合需要慢慢放松的一天，茶香干净，负担轻。',
    image: '/assets/mockups/cat-luck-1.png'
  },
  {
    id: 'warm-oolong',
    name: '暖木乌龙奶茶',
    price: 32,
    tags: ['温热', '奶香', '安抚'],
    reason: '适合疲惫或想被照顾的时候，口感更有包裹感。',
    image: '/assets/mockups/cat-luck-2.png'
  },
  {
    id: 'berry-tarot',
    name: '莓果塔罗气泡茶',
    price: 34,
    tags: ['果香', '分享', '轻盈'],
    reason: '适合想拍照、想把今天变得有记忆点的时刻。',
    image: '/assets/mockups/cat-luck-3.png'
  }
]

const pets = [
  {
    id: 'mori',
    name: '森森',
    species: 'cat',
    role: '安静守护型',
    status: '今日可远距离互动',
    boundary: '不建议抱起，可以轻声打招呼。',
    image: '/assets/mockups/cat-luck-4.png'
  },
  {
    id: 'nanako',
    name: '奈奈',
    species: 'dog',
    role: '活泼治愈型',
    status: '下午 14:00-17:00 出勤',
    boundary: '可在店员引导下互动，请勿投喂。',
    image: '/assets/mockups/cat-luck-5.png'
  }
]

const mockups = [
  '/assets/mockups/cat-luck-1.png',
  '/assets/mockups/cat-luck-2.png',
  '/assets/mockups/cat-luck-3.png',
  '/assets/mockups/cat-luck-4.png',
  '/assets/mockups/cat-luck-5.png'
]

module.exports = {
  moodQuestions,
  drinks,
  pets,
  mockups
}

