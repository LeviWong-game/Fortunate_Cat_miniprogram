Page({
  data: {
    todayStats: [
      { label: '今日主题', value: '轻量陪伴' },
      { label: '完成时间', value: '约 3 分钟' },
      { label: '推荐内容', value: '伙伴 + 饮品' },
      { label: '使用边界', value: '娱乐建议' }
    ],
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

