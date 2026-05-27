function navigateTo(page, params = {}) {
  const query = Object.keys(params)
    .map((key) => `${key}=${encodeURIComponent(params[key])}`)
    .join('&')
  const url = query ? `${page}?${query}` : page
  wx.navigateTo({ url })
}

module.exports = {
  navigateTo
}

