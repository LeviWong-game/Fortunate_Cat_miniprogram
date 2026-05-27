const { moodQuestions } = require('../../services/mockData')
const { buildMoodResult } = require('../../services/recommendation')

Page({
  data: {
    questions: moodQuestions,
    currentIndex: 0,
    answers: {}
  },

  selectOption(event) {
    const { questionId, value } = event.currentTarget.dataset
    const answers = Object.assign({}, this.data.answers, {
      [questionId]: value
    })

    if (this.data.currentIndex < this.data.questions.length - 1) {
      this.setData({
        answers,
        currentIndex: this.data.currentIndex + 1
      })
      return
    }

    const result = buildMoodResult(answers)
    getApp().globalData.latestMoodResult = result
    wx.navigateTo({ url: '/pages/result/index' })
  }
})

