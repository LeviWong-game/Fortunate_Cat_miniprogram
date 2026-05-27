const { drinks, pets } = require('./mockData')

function buildMoodResult(answers) {
  const mood = answers.mood || '想被陪伴'
  const taste = answers.taste || '清爽茶香'
  const scene = answers.scene || '短暂安静'
  const petStyle = answers.pet || '安静守护型'

  const drink = pickDrink(taste, mood)
  const pet = pets.find((item) => item.role === petStyle) || pets[0]

  return {
    keyword: getKeyword(mood),
    mood,
    taste,
    scene,
    spiritPet: pet,
    drink,
    comfortText: buildComfortText(mood, pet.name, drink.name),
    microAction: '喝第一口之前，给自己 30 秒，只需要慢慢呼吸一次。',
    aiNotice: '本结果由 AI 辅助生成，仅用于娱乐陪伴与消费推荐，不构成心理诊断或治疗建议。'
  }
}

function pickDrink(taste, mood) {
  if (taste.includes('温热') || mood.includes('累')) return drinks[1]
  if (taste.includes('果香') || mood.includes('轻松')) return drinks[2]
  return drinks[0]
}

function getKeyword(mood) {
  if (mood.includes('焦虑')) return '慢下来'
  if (mood.includes('累')) return '被接住'
  if (mood.includes('陪伴')) return '有人在'
  return '变轻盈'
}

function buildComfortText(mood, petName, drinkName) {
  return `今天的你不需要立刻变好。${petName}会在雨林里陪你坐一会儿，${drinkName}负责把这一刻变得柔软一点。`
}

module.exports = {
  buildMoodResult
}

