const { drinks } = require('../../services/mockData')

Page({
  data: {
    drinks
  },

  addToCart(event) {
    const { name } = event.currentTarget.dataset
    wx.showToast({
      title: `${name} 已加入`,
      icon: 'none'
    })
  }
})

