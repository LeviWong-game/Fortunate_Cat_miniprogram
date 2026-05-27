const { buildMoodResult } = require('../../services/recommendation')

Page({
  data: {
    result: null
  },

  onLoad() {
    const result = getApp().globalData.latestMoodResult || buildMoodResult({})
    this.setData({ result })
  },

  goMenu() {
    wx.switchTab({ url: '/pages/menu/index' })
  },

  retest() {
    wx.redirectTo({ url: '/pages/test/index' })
  }
})

