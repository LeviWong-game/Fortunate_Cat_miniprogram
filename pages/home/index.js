const { mockups } = require('../../services/mockData')

Page({
  data: {
    heroImage: mockups[0],
    keywords: ['情绪茶语', '灵魂猫狗', '专属饮品', '轻陪伴'],
    steps: [
      '3分钟快测',
      '生成今日猫运',
      '推荐专属饮品',
      '分享或下单'
    ]
  },

  startTest() {
    wx.navigateTo({ url: '/pages/test/index' })
  },

  goMenu() {
    wx.switchTab({ url: '/pages/menu/index' })
  }
})

