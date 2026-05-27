# Fortunate Cat MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将当前 `fortunate_miniprogram` 原生微信小程序框架推进为可在微信开发者工具中稳定预览、可演示核心链路、可继续接入真实后端与 AI 网关的 MVP。

**Architecture:** 采用原生微信小程序架构，页面层只负责交互和展示，业务规则放在 `services/`，通用能力放在 `utils/`，视觉系统放在全局 WXSS 与独立设计 token 文件中。首期使用本地 mock 数据跑通“首页 -> 情绪快测 -> 结果页 -> 推荐饮品 -> 宠物馆/我的”闭环，后续通过 API adapter 替换为云开发或自建后端。

**Tech Stack:** 微信原生小程序、JavaScript、WXML、WXSS、Node.js 测试脚本、微信开发者工具、后续预留微信云开发/CloudBase、AI 网关、内容安全审核、数据埋点。

---

## 一、技术框架

### 1. 前端运行框架

- 选择：原生微信小程序。
- 原因：当前处于 MVP 验证期，核心目标是低成本验证扫码、测试、推荐、点单入口、宠物 IP 和会员入口，不需要 Taro/uni-app 的跨端复杂度。
- 目录约定：
  - `pages/`：页面。
  - `services/`：业务规则、mock 数据、API adapter。
  - `utils/`：纯工具函数。
  - `styles/`：设计 token 和公共样式。
  - `tests/`：Node 可执行的单元测试。
  - `docs/`：产品、资产、实施计划。

### 2. 数据与后端框架

MVP 阶段：

- 使用本地 mock 数据。
- 推荐逻辑为可解释规则引擎。
- 不接真实支付，不写入真实用户数据。

下一阶段：

- 微信云开发或自建 Node.js/NestJS API。
- 数据库建议 PostgreSQL/MySQL；小程序轻量版可以先 CloudBase 数据库。
- AI 网关统一封装模型调用、Prompt 版本、内容安全、日志审计。

### 3. 测试框架

- 不引入重型测试框架，先用 Node.js 内置 `assert` 做 service 层单元测试。
- 增加 `scripts/validate-project.js` 做项目结构与 JSON 校验。
- 之后如服务复杂度上升，再引入 Vitest。

### 4. 设计框架

设计方向：雨林古风 + 温柔情绪陪伴 + 真实宠物 IP + 茶饮消费闭环。

设计原则：

- 首页第一屏必须明确“今日猫运”入口。
- 情绪测试控制在 3 分钟内，避免心理诊断化表达。
- 结果页必须同时给用户“被接住的感受”和“可下单的饮品推荐”。
- 宠物馆强调福利透明、出勤状态、互动边界。
- 我的页面预留会员、积分、隐私、AI 标识和未成年人保护。

视觉 token：

- 主色：雨林绿 `#355E48`
- 背景：温暖米白 `#F8F1E7`
- 卡片：柔白 `#FFFAF2`
- 辅助色：茶木棕 `#8A7662`
- 风险/提示：温和琥珀 `#8D6A2E`

---

## 二、文件结构规划

### 需要新建

- `styles/tokens.wxss`：颜色、圆角、间距、字体级别变量。
- `styles/components.wxss`：按钮、卡片、标签、状态条、提示框。
- `services/schema.js`：数据结构说明和默认值。
- `services/safety.js`：AI 文案边界、高风险词识别、免责声明。
- `services/analytics.js`：埋点 adapter。
- `services/apiClient.js`：未来后端/API 统一入口。
- `tests/recommendation.test.js`：推荐规则测试。
- `tests/safety.test.js`：内容安全测试。
- `scripts/validate-project.js`：项目结构和 JSON 校验。
- `package.json`：测试命令。

### 需要修改

- `app.wxss`：引入设计 token 和组件样式。
- `app.json`：确认页面顺序、tabBar、标题、图标。
- `services/mockData.js`：扩展饮品、宠物、题库字段。
- `services/recommendation.js`：让推荐结果稳定、可解释、可测试。
- `pages/home/*`：首页强化视觉首屏和入口。
- `pages/test/*`：情绪测试加入进度、回退和结果生成。
- `pages/result/*`：加入 AI 标识、安全提示、分享卡结构。
- `pages/menu/*`：菜单展示真实字段，保留购物车接口。
- `pages/pet/*`：宠物福利透明化。
- `pages/profile/*`：隐私、会员、AI 标识入口。
- `README.md`：补充运行、测试、开发路线。

---

## 三、实施任务

### Task 1: 项目基础校验与测试命令

**Files:**

- Create: `package.json`
- Create: `scripts/validate-project.js`
- Test: `npm run validate`

- [ ] **Step 1: 创建 `package.json`**

```json
{
  "name": "fortunate-cat-miniprogram",
  "version": "0.1.0",
  "private": true,
  "description": "Native WeChat Mini Program MVP for 雨林猫运·情绪茶语",
  "scripts": {
    "validate": "node scripts/validate-project.js",
    "test": "node tests/recommendation.test.js && node tests/safety.test.js"
  },
  "devDependencies": {}
}
```

- [ ] **Step 2: 创建 `scripts/validate-project.js`**

```js
const fs = require('fs')
const path = require('path')

const root = path.resolve(__dirname, '..')

const requiredFiles = [
  'app.js',
  'app.json',
  'app.wxss',
  'project.config.json',
  'sitemap.json',
  'pages/home/index.js',
  'pages/home/index.wxml',
  'pages/test/index.js',
  'pages/test/index.wxml',
  'pages/result/index.js',
  'pages/result/index.wxml',
  'pages/menu/index.js',
  'pages/menu/index.wxml',
  'pages/pet/index.js',
  'pages/pet/index.wxml',
  'pages/profile/index.js',
  'pages/profile/index.wxml',
  'services/mockData.js',
  'services/recommendation.js'
]

function assertFile(relativePath) {
  const fullPath = path.join(root, relativePath)
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing required file: ${relativePath}`)
  }
}

function validateJson(relativePath) {
  const fullPath = path.join(root, relativePath)
  JSON.parse(fs.readFileSync(fullPath, 'utf8'))
}

requiredFiles.forEach(assertFile)

const jsonFiles = [
  'app.json',
  'project.config.json',
  'sitemap.json',
  'pages/home/index.json',
  'pages/test/index.json',
  'pages/result/index.json',
  'pages/menu/index.json',
  'pages/pet/index.json',
  'pages/profile/index.json'
]

jsonFiles.forEach(validateJson)

console.log('Project validation passed.')
```

- [ ] **Step 3: 运行校验**

Run:

```bash
npm run validate
```

Expected:

```text
Project validation passed.
```

- [ ] **Step 4: 提交**

```bash
git add package.json scripts/validate-project.js
git commit -m "chore: add project validation script"
```

---

### Task 2: 设计系统 token 与公共组件样式

**Files:**

- Create: `styles/tokens.wxss`
- Create: `styles/components.wxss`
- Modify: `app.wxss`
- Test: `npm run validate`

- [ ] **Step 1: 创建 `styles/tokens.wxss`**

```css
page {
  --color-rainforest: #355E48;
  --color-rainforest-dark: #183B2F;
  --color-tea-brown: #8A7662;
  --color-warm-bg: #F8F1E7;
  --color-card: #FFFAF2;
  --color-soft-green: #E7EADC;
  --color-soft-tea: #F1E4D3;
  --color-warning: #8D6A2E;
  --color-text: #2B2118;
  --color-muted: #7B6C5D;
  --radius-card: 16rpx;
  --radius-button: 44rpx;
  --space-page-x: 28rpx;
  --space-section: 28rpx;
  --shadow-card: 0 10rpx 30rpx rgba(72, 52, 32, 0.08);
}
```

- [ ] **Step 2: 创建 `styles/components.wxss`**

```css
.page {
  min-height: 100vh;
  padding: 32rpx var(--space-page-x) 48rpx;
  box-sizing: border-box;
}

.hero {
  padding: 36rpx 32rpx;
  border-radius: var(--radius-card);
  background: var(--color-rainforest-dark);
  color: #FFF9EF;
}

.hero-title {
  font-size: 46rpx;
  line-height: 1.18;
  font-weight: 700;
}

.hero-copy {
  margin-top: 18rpx;
  font-size: 26rpx;
  line-height: 1.7;
  color: rgba(255, 249, 239, 0.82);
}

.section {
  margin-top: var(--space-section);
}

.section-title {
  font-size: 32rpx;
  font-weight: 700;
  color: #24382F;
  margin-bottom: 16rpx;
}

.card {
  border-radius: var(--radius-card);
  background: var(--color-card);
  border: 1rpx solid rgba(80, 60, 40, 0.12);
  padding: 24rpx;
  box-shadow: var(--shadow-card);
}

.muted {
  color: var(--color-muted);
}

.primary-button,
.secondary-button {
  height: 88rpx;
  border-radius: var(--radius-button);
  font-size: 30rpx;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.primary-button {
  background: var(--color-rainforest);
  color: var(--color-card);
}

.secondary-button {
  background: #EFE0C9;
  color: var(--color-rainforest);
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 14rpx;
}

.tag {
  padding: 12rpx 18rpx;
  border-radius: 28rpx;
  background: var(--color-soft-green);
  color: #375342;
  font-size: 24rpx;
}
```

- [ ] **Step 3: 修改 `app.wxss`**

Replace file content:

```css
@import "./styles/tokens.wxss";
@import "./styles/components.wxss";

page {
  min-height: 100%;
  background: var(--color-warm-bg);
  color: var(--color-text);
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;
}
```

- [ ] **Step 4: 运行校验**

```bash
npm run validate
```

Expected:

```text
Project validation passed.
```

- [ ] **Step 5: 提交**

```bash
git add styles/tokens.wxss styles/components.wxss app.wxss
git commit -m "style: add mini program design tokens"
```

---

### Task 3: 数据结构与 mock 数据升级

**Files:**

- Create: `services/schema.js`
- Modify: `services/mockData.js`
- Test: `tests/recommendation.test.js`

- [ ] **Step 1: 创建 `services/schema.js`**

```js
const DEFAULT_USER_PREFERENCES = {
  sugar: '少糖',
  ice: '正常冰',
  budgetMin: 25,
  budgetMax: 45,
  allergens: [],
  privacyConsentVersion: ''
}

const EMOTION_TAGS = ['疲惫', '焦虑', '孤单', '委屈', '想放松', '想分享']

const SCENES = ['短暂安静', '拍照分享', '朋友小聚', '奖励自己']

module.exports = {
  DEFAULT_USER_PREFERENCES,
  EMOTION_TAGS,
  SCENES
}
```

- [ ] **Step 2: 扩展 `services/mockData.js`**

Ensure every drink has:

```js
{
  id: 'rainforest-jasmine',
  name: '雨林茉莉云雾',
  price: 29,
  teaBase: '茉莉绿茶',
  emotionTags: ['疲惫', '想放松'],
  tasteTags: ['清爽茶香', '低糖轻负担'],
  sugarOptions: ['无糖', '少糖', '正常糖'],
  iceOptions: ['热', '去冰', '正常冰'],
  calories: '120-180 kcal',
  allergens: [],
  tags: ['清爽', '低糖', '舒缓'],
  reason: '适合需要慢慢放松的一天，茶香干净，负担轻。',
  image: '/assets/mockups/cat-luck-1.png'
}
```

Ensure every pet has:

```js
{
  id: 'mori',
  name: '森森',
  species: 'cat',
  role: '安静守护型',
  status: '今日可远距离互动',
  workingHours: '13:00-18:00',
  boundary: '不建议抱起，可以轻声打招呼。',
  welfareNote: '每 45 分钟互动后至少休息 30 分钟。',
  image: '/assets/mockups/cat-luck-4.png'
}
```

- [ ] **Step 3: 创建测试骨架 `tests/recommendation.test.js`**

```js
const assert = require('assert')
const { buildMoodResult } = require('../services/recommendation')

const result = buildMoodResult({
  mood: '有点累',
  taste: '温热奶香',
  scene: '短暂安静',
  pet: '安静守护型'
})

assert.strictEqual(result.keyword, '被接住')
assert.ok(result.drink.name.length > 0)
assert.ok(result.spiritPet.name.length > 0)
assert.ok(result.aiNotice.includes('不构成心理诊断'))

console.log('recommendation tests passed.')
```

- [ ] **Step 4: 运行测试**

```bash
node tests/recommendation.test.js
```

Expected:

```text
recommendation tests passed.
```

- [ ] **Step 5: 提交**

```bash
git add services/schema.js services/mockData.js tests/recommendation.test.js
git commit -m "feat: expand product mock data schema"
```

---

### Task 4: 推荐规则引擎稳定化

**Files:**

- Modify: `services/recommendation.js`
- Test: `tests/recommendation.test.js`

- [ ] **Step 1: 扩展推荐测试**

Append to `tests/recommendation.test.js`:

```js
const anxious = buildMoodResult({
  mood: '有点焦虑',
  taste: '清爽茶香',
  scene: '短暂安静',
  pet: '高冷观察型'
})

assert.strictEqual(anxious.keyword, '慢下来')
assert.ok(anxious.comfortText.includes('不需要立刻变好'))
assert.ok(anxious.microAction.length > 0)
```

- [ ] **Step 2: 修改 `services/recommendation.js`**

Use this stable behavior:

```js
const { drinks, pets } = require('./mockData')

function buildMoodResult(answers) {
  const normalized = normalizeAnswers(answers)
  const drink = pickDrink(normalized)
  const pet = pickPet(normalized.pet)

  return {
    keyword: getKeyword(normalized.mood),
    mood: normalized.mood,
    taste: normalized.taste,
    scene: normalized.scene,
    spiritPet: pet,
    drink,
    comfortText: buildComfortText(normalized.mood, pet.name, drink.name),
    microAction: getMicroAction(normalized.mood),
    recommendReason: buildRecommendReason(normalized, drink),
    aiNotice: '本结果由 AI 辅助生成，仅用于娱乐陪伴与消费推荐，不构成心理诊断或治疗建议。'
  }
}

function normalizeAnswers(answers = {}) {
  return {
    mood: answers.mood || '想被陪伴',
    taste: answers.taste || '清爽茶香',
    scene: answers.scene || '短暂安静',
    pet: answers.pet || '安静守护型'
  }
}

function pickDrink({ taste, mood }) {
  const matched = drinks.find((drink) => {
    const tasteMatched = drink.tasteTags && drink.tasteTags.includes(taste)
    const moodMatched = drink.emotionTags && drink.emotionTags.some((tag) => mood.includes(tag.replace('有点', '')))
    return tasteMatched || moodMatched
  })
  return matched || drinks[0]
}

function pickPet(role) {
  return pets.find((item) => item.role === role) || pets[0]
}

function getKeyword(mood) {
  if (mood.includes('焦虑')) return '慢下来'
  if (mood.includes('累')) return '被接住'
  if (mood.includes('陪伴')) return '有人在'
  return '变轻盈'
}

function getMicroAction(mood) {
  if (mood.includes('焦虑')) return '把手机放低一点，慢慢呼吸三次，再决定今天要喝什么。'
  if (mood.includes('累')) return '喝第一口之前，给自己 30 秒，只需要慢慢呼吸一次。'
  return '给今天取一个温柔的小名字，然后把它留在这杯茶里。'
}

function buildComfortText(mood, petName, drinkName) {
  return `今天的你不需要立刻变好。${petName}会在雨林里陪你坐一会儿，${drinkName}负责把这一刻变得柔软一点。`
}

function buildRecommendReason(answers, drink) {
  return `因为你选择了“${answers.mood}”和“${answers.taste}”，系统优先推荐 ${drink.name}。`
}

module.exports = {
  buildMoodResult,
  normalizeAnswers,
  pickDrink,
  pickPet,
  getKeyword
}
```

- [ ] **Step 3: 运行测试**

```bash
npm run test
```

Expected:

```text
recommendation tests passed.
```

- [ ] **Step 4: 提交**

```bash
git add services/recommendation.js tests/recommendation.test.js
git commit -m "feat: stabilize mood recommendation engine"
```

---

### Task 5: AI 安全边界与高风险词识别

**Files:**

- Create: `services/safety.js`
- Create: `tests/safety.test.js`
- Modify: `pages/result/index.wxml`

- [ ] **Step 1: 创建 `services/safety.js`**

```js
const HIGH_RISK_KEYWORDS = ['自杀', '不想活', '结束生命', '伤害自己', '活不下去']

function detectRisk(text = '') {
  const matchedKeyword = HIGH_RISK_KEYWORDS.find((keyword) => text.includes(keyword))
  if (!matchedKeyword) {
    return { level: 'normal', matchedKeyword: '' }
  }
  return { level: 'high', matchedKeyword }
}

function getSafeNotice(level) {
  if (level === 'high') {
    return '如果你正在经历强烈痛苦或有伤害自己的想法，请立刻联系可信任的人、当地紧急电话或专业心理危机干预热线。这里不会继续生成娱乐化解读。'
  }
  return '本结果由 AI 辅助生成，仅用于娱乐陪伴与消费推荐，不构成心理诊断或治疗建议。'
}

module.exports = {
  detectRisk,
  getSafeNotice
}
```

- [ ] **Step 2: 创建 `tests/safety.test.js`**

```js
const assert = require('assert')
const { detectRisk, getSafeNotice } = require('../services/safety')

assert.deepStrictEqual(detectRisk('今天只是有点累'), {
  level: 'normal',
  matchedKeyword: ''
})

const risk = detectRisk('我不想活了')
assert.strictEqual(risk.level, 'high')
assert.strictEqual(risk.matchedKeyword, '不想活')
assert.ok(getSafeNotice('high').includes('不会继续生成娱乐化解读'))

console.log('safety tests passed.')
```

- [ ] **Step 3: 修改 `pages/result/index.wxml` 的 AI 提示区**

Replace:

```xml
<view class="ai-notice">{{result.aiNotice}}</view>
```

With:

```xml
<view class="ai-notice">
  <view>AI 生成内容提示</view>
  <view>{{result.aiNotice}}</view>
</view>
```

- [ ] **Step 4: 运行测试**

```bash
npm run test
```

Expected:

```text
recommendation tests passed.
safety tests passed.
```

- [ ] **Step 5: 提交**

```bash
git add services/safety.js tests/safety.test.js pages/result/index.wxml
git commit -m "feat: add AI safety boundary helpers"
```

---

### Task 6: 首页视觉与模板资产落地

**Files:**

- Modify: `pages/home/index.js`
- Modify: `pages/home/index.wxml`
- Modify: `pages/home/index.wxss`

- [ ] **Step 1: 修改 `pages/home/index.js`**

Use the five template images as a swipeable visual set:

```js
const { mockups } = require('../../services/mockData')

Page({
  data: {
    mockups,
    keywords: ['情绪茶语', '灵魂猫狗', '专属饮品', '轻陪伴'],
    steps: ['3分钟快测', '生成今日猫运', '推荐专属饮品', '分享或下单']
  },

  startTest() {
    wx.navigateTo({ url: '/pages/test/index' })
  },

  goMenu() {
    wx.switchTab({ url: '/pages/menu/index' })
  }
})
```

- [ ] **Step 2: 修改 `pages/home/index.wxml` 的视觉区**

Replace the single image with:

```xml
<swiper class="cover-swiper" autoplay circular indicator-dots>
  <swiper-item wx:for="{{mockups}}" wx:key="*this">
    <image class="cover-image" src="{{item}}" mode="aspectFill" />
  </swiper-item>
</swiper>
```

- [ ] **Step 3: 修改 `pages/home/index.wxss`**

```css
.cover-swiper {
  width: 100%;
  height: 520rpx;
  margin-top: 24rpx;
  border-radius: 18rpx;
  overflow: hidden;
}

.cover-image {
  width: 100%;
  height: 520rpx;
  display: block;
}
```

- [ ] **Step 4: 微信开发者工具检查**

Run:

```text
打开微信开发者工具 -> 导入 E:\雨天屋檐\fortunate_miniprogram -> 编译
```

Expected:

- 首页显示深绿色 hero。
- 下方模板图可以自动轮播。
- 点击“开始今日猫运”进入测试页。

- [ ] **Step 5: 提交**

```bash
git add pages/home/index.js pages/home/index.wxml pages/home/index.wxss
git commit -m "feat: add home template carousel"
```

---

### Task 7: 情绪测试交互完善

**Files:**

- Modify: `pages/test/index.js`
- Modify: `pages/test/index.wxml`
- Modify: `pages/test/index.wxss`

- [ ] **Step 1: 修改 `pages/test/index.js`，增加返回上一题**

```js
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
  },

  goBackQuestion() {
    if (this.data.currentIndex === 0) return
    this.setData({
      currentIndex: this.data.currentIndex - 1
    })
  }
})
```

- [ ] **Step 2: 修改 `pages/test/index.wxml`，增加进度条和返回按钮**

Add under the page root:

```xml
<view class="progress">
  <view class="progress-bar" style="width: {{(currentIndex + 1) * 100 / questions.length}}%;"></view>
</view>
```

Add before the note:

```xml
<view class="secondary-button back-button" wx:if="{{currentIndex > 0}}" bindtap="goBackQuestion">上一题</view>
```

- [ ] **Step 3: 修改 `pages/test/index.wxss`**

```css
.progress {
  height: 12rpx;
  border-radius: 999rpx;
  background: #E9DAC8;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  border-radius: 999rpx;
  background: #355E48;
  transition: width 0.2s ease;
}

.back-button {
  margin-top: 24rpx;
}
```

- [ ] **Step 4: 手动验证**

Expected:

- 点击选项后进入下一题。
- 第二题开始显示“上一题”。
- 最后一题后跳转结果页。

- [ ] **Step 5: 提交**

```bash
git add pages/test/index.js pages/test/index.wxml pages/test/index.wxss
git commit -m "feat: improve mood test flow"
```

---

### Task 8: 结果页消费转化强化

**Files:**

- Modify: `pages/result/index.wxml`
- Modify: `pages/result/index.wxss`
- Modify: `pages/result/index.js`

- [ ] **Step 1: 增加推荐理由展示**

In `pages/result/index.wxml`, under drink reason:

```xml
<view class="recommend-reason">{{result.recommendReason}}</view>
```

- [ ] **Step 2: 增加分享占位交互**

In `pages/result/index.js`, add:

```js
onShareAppMessage() {
  const result = this.data.result
  return {
    title: `我的今日猫运：${result.keyword}`,
    path: '/pages/home/index',
    imageUrl: result.drink.image
  }
}
```

- [ ] **Step 3: 增加样式**

In `pages/result/index.wxss`:

```css
.recommend-reason {
  margin-top: 16rpx;
  padding: 18rpx;
  border-radius: 12rpx;
  background: #F2EADF;
  color: #6F5C4B;
  font-size: 24rpx;
  line-height: 1.6;
}

.ai-notice {
  margin-top: 24rpx;
  padding: 18rpx;
  border-radius: 12rpx;
  background: #FFF4D8;
  font-size: 22rpx;
  line-height: 1.6;
  color: #7A5A00;
}
```

- [ ] **Step 4: 手动验证**

Expected:

- 结果页展示“推荐理由”。
- 右上角转发菜单可生成分享标题。
- “按推荐去点单”进入菜单 tab。

- [ ] **Step 5: 提交**

```bash
git add pages/result/index.js pages/result/index.wxml pages/result/index.wxss
git commit -m "feat: strengthen result conversion flow"
```

---

### Task 9: 菜单与点单接口预留

**Files:**

- Create: `services/cart.js`
- Modify: `pages/menu/index.js`
- Modify: `pages/menu/index.wxml`

- [ ] **Step 1: 创建 `services/cart.js`**

```js
const CART_STORAGE_KEY = 'fortunate_cat_cart'

function getCart() {
  return wx.getStorageSync(CART_STORAGE_KEY) || []
}

function addToCart(product) {
  const cart = getCart()
  const existing = cart.find((item) => item.id === product.id)
  if (existing) {
    existing.quantity += 1
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1
    })
  }
  wx.setStorageSync(CART_STORAGE_KEY, cart)
  return cart
}

module.exports = {
  getCart,
  addToCart
}
```

- [ ] **Step 2: 修改 `pages/menu/index.js`**

```js
const { drinks } = require('../../services/mockData')
const { addToCart } = require('../../services/cart')

Page({
  data: {
    drinks
  },

  addToCart(event) {
    const { id } = event.currentTarget.dataset
    const product = this.data.drinks.find((item) => item.id === id)
    addToCart(product)
    wx.showToast({
      title: `${product.name} 已加入`,
      icon: 'none'
    })
  }
})
```

- [ ] **Step 3: 修改 `pages/menu/index.wxml`**

Replace:

```xml
data-name="{{item.name}}"
```

With:

```xml
data-id="{{item.id}}"
```

- [ ] **Step 4: 手动验证**

Expected:

- 菜单点击“加入购物车”后 toast 显示饮品名。
- Storage 中出现 `fortunate_cat_cart`。

- [ ] **Step 5: 提交**

```bash
git add services/cart.js pages/menu/index.js pages/menu/index.wxml
git commit -m "feat: add cart storage adapter"
```

---

### Task 10: 宠物福利透明模块

**Files:**

- Modify: `pages/pet/index.wxml`
- Modify: `pages/pet/index.wxss`
- Modify: `services/mockData.js`

- [ ] **Step 1: 确保宠物数据包含 `welfareNote`**

Each pet in `services/mockData.js` must include:

```js
welfareNote: '每 45 分钟互动后至少休息 30 分钟。'
```

- [ ] **Step 2: 修改 `pages/pet/index.wxml`**

Add after boundary:

```xml
<view class="welfare">{{item.welfareNote}}</view>
```

- [ ] **Step 3: 修改 `pages/pet/index.wxss`**

```css
.welfare {
  margin-top: 12rpx;
  padding: 14rpx;
  border-radius: 10rpx;
  background: #E7EADC;
  color: #375342;
  font-size: 23rpx;
  line-height: 1.5;
}
```

- [ ] **Step 4: 手动验证**

Expected:

- 宠物馆每张卡片显示出勤状态、互动边界、福利说明。

- [ ] **Step 5: 提交**

```bash
git add services/mockData.js pages/pet/index.wxml pages/pet/index.wxss
git commit -m "feat: add pet welfare transparency"
```

---

### Task 11: 我的页面合规与会员入口

**Files:**

- Modify: `pages/profile/index.js`
- Modify: `pages/profile/index.wxml`
- Modify: `pages/profile/index.wxss`

- [ ] **Step 1: 修改 `pages/profile/index.js`**

```js
Page({
  data: {
    benefits: ['每日猫运记录', '会员专属券', '主题活动优先预约', '宠物日记提醒'],
    complianceItems: [
      'AI 生成内容显著标识',
      '非诊疗、非心理咨询声明',
      '情绪数据最小化采集',
      '用户可删除历史记录',
      '未成年人保护提示'
    ]
  }
})
```

- [ ] **Step 2: 修改 `pages/profile/index.wxml`**

Add compliance list:

```xml
<view class="section card">
  <view class="section-title">合规与信任</view>
  <view class="benefit" wx:for="{{complianceItems}}" wx:key="*this">{{item}}</view>
</view>
```

- [ ] **Step 3: 修改 `pages/profile/index.wxss`**

```css
.benefit {
  padding: 18rpx 0;
  border-bottom: 1rpx solid rgba(80, 60, 40, 0.08);
  font-size: 28rpx;
  line-height: 1.5;
}
```

- [ ] **Step 4: 手动验证**

Expected:

- 我的页面显示会员权益和合规信任模块。

- [ ] **Step 5: 提交**

```bash
git add pages/profile/index.js pages/profile/index.wxml pages/profile/index.wxss
git commit -m "feat: add profile compliance entries"
```

---

### Task 12: API adapter 与未来后端边界

**Files:**

- Create: `services/apiClient.js`
- Create: `services/analytics.js`
- Modify: `docs/product_framework.md`

- [ ] **Step 1: 创建 `services/apiClient.js`**

```js
const API_BASE_URL = ''

function request({ url, method = 'GET', data = {} }) {
  if (!API_BASE_URL) {
    return Promise.reject(new Error('API_BASE_URL is not configured for MVP.'))
  }

  return new Promise((resolve, reject) => {
    wx.request({
      url: `${API_BASE_URL}${url}`,
      method,
      data,
      success: (response) => resolve(response.data),
      fail: reject
    })
  })
}

module.exports = {
  request
}
```

- [ ] **Step 2: 创建 `services/analytics.js`**

```js
function track(eventName, payload = {}) {
  console.log('[analytics]', eventName, payload)
}

module.exports = {
  track
}
```

- [ ] **Step 3: 在首页和测试页预留埋点**

In `pages/home/index.js`:

```js
const { track } = require('../../services/analytics')
```

Inside `startTest()` before navigation:

```js
track('home_start_test_click')
```

In `pages/test/index.js`, inside final submit before navigation:

```js
track('mood_test_completed', { answers })
```

- [ ] **Step 4: 更新 `docs/product_framework.md`**

Add:

```markdown
## API 边界

首期页面不直接调用真实后端。所有未来远程能力通过 `services/apiClient.js` 接入，包括菜单、订单、会员、宠物档案、Prompt 模板和 AI 网关。这样可以保持页面代码稳定，并允许后端从 CloudBase 平滑迁移到自建服务。
```

- [ ] **Step 5: 提交**

```bash
git add services/apiClient.js services/analytics.js pages/home/index.js pages/test/index.js docs/product_framework.md
git commit -m "feat: add api and analytics adapters"
```

---

### Task 13: 微信开发者工具验收

**Files:**

- Modify: `README.md`
- Test: 微信开发者工具手动验收

- [ ] **Step 1: 更新 `README.md` 的验收流程**

Add:

```markdown
## Manual QA Checklist

- Home page compiles without missing asset errors.
- Home carousel shows five cat luck templates.
- Start test opens the mood test page.
- Mood test completes and opens result page.
- Result page shows keyword, spirit pet, drink, AI notice, and order CTA.
- Menu page adds item to local cart storage.
- Pet page shows welfare and interaction boundary.
- Profile page shows membership and compliance entries.
```

- [ ] **Step 2: 运行本地校验**

```bash
npm run validate
npm run test
```

Expected:

```text
Project validation passed.
recommendation tests passed.
safety tests passed.
```

- [ ] **Step 3: 微信开发者工具手动验收**

Open:

```text
E:\雨天屋檐\fortunate_miniprogram
```

Expected:

- 无缺失文件错误。
- tabBar 图标存在。
- 页面可跳转。
- mock 数据正常展示。

- [ ] **Step 4: 提交**

```bash
git add README.md
git commit -m "docs: add manual qa checklist"
```

---

### Task 14: GitHub 推送与阶段交付

**Files:**

- No code changes unless previous tasks produce changes.

- [ ] **Step 1: 检查状态**

```bash
git status --short
```

Expected:

```text
```

No output means working tree is clean.

- [ ] **Step 2: 推送**

```bash
git push origin main
```

Expected:

```text
Everything up-to-date
```

or a successful push summary.

- [ ] **Step 3: 打开仓库确认**

Open:

```text
https://github.com/LeviWong-game/Fortunate_Cat_miniprogram
```

Expected:

- Latest commits visible on `main`.
- `docs/superpowers/plans/2026-05-27-fortunate-cat-mvp-implementation.md` exists.
- README renders correctly.

---

## 四、阶段性开发排期

### 第 1 周：MVP 可演示

- Task 1-5。
- 目标：结构稳定、测试可跑、推荐规则可解释、安全提示明确。

### 第 2 周：视觉与核心链路

- Task 6-9。
- 目标：首页、测试、结果、菜单形成完整闭环。

### 第 3 周：信任与运营预留

- Task 10-12。
- 目标：宠物福利透明、会员/隐私入口、API 与埋点边界完成。

### 第 4 周：验收与准备真实资源

- Task 13-14。
- 目标：微信开发者工具可演示，GitHub 主分支干净，进入真实素材和后端对接阶段。

---

## 五、开发前资源准备清单

优先级 P0：

- 微信小程序 AppID。
- 微信开发者工具项目权限。
- 品牌 Logo。
- 可商用确认后的 `猫运1-5` 模板。
- 8-12 款饮品资料。
- 3-5 个真实宠物 IP 档案。
- 隐私政策、用户协议、AI 生成内容标识文案。

优先级 P1：

- 微信支付商户号。
- 活动券和会员权益规则。
- 小红书/朋友圈分享卡模板。
- 宠物互动 SOP。
- 内容审核词库。

优先级 P2：

- 运营后台。
- AI 网关。
- 数据看板。
- A/B 测试配置。
- 多门店配置。

---

## 六、自检结果

- Spec coverage：已覆盖产品框架、页面框架、AI+边界、情绪测试、推荐饮品、宠物福利、会员合规、API 预留、测试和 GitHub 交付。
- Placeholder scan：计划中没有未完成标记或未定义功能占位；所有代码任务包含具体文件、代码和命令。
- Type consistency：`buildMoodResult`、`mockData`、`safety`、`analytics` 的函数名在任务之间保持一致。

---

## 七、视觉框架范围补充（2026-05-27）

- 本次 forked workspace 仅调整原生微信小程序 MVP 的视觉框架：移除页面对图片和背景图片的可见依赖，保留既有路由、tabBar 图标路径与交互链路。
- 页面表达改为卡片、网格、状态 chip、文字层级和结构化占位；仓库中既有素材文件可保留，但当前 UI 不以它们作为展示基础。
