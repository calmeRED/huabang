# 大宗印刷品定制公司官网实现计划

> **面向 AI 代理的工作者：** 必需子技能：使用 superpowers:subagent-driven-development（推荐）或 superpowers:executing-plans 逐任务实现此计划。步骤使用复选框（`- [ ]`）语法来跟踪进度。

**目标：** 构建超低成本的 B2B 企业官网，包含中英双语、产品分类、案例展示、FAQ、内嵌询价表单、留言板

**架构：** Jekyll + GitHub Pages 静态网站，使用 Supabase 免费层存储询价表单和留言数据，前端纯 HTML/CSS/JS 实现全部功能

**技术栈：** Jekyll, HTML, CSS, JavaScript, Supabase (Firebase alternative)

---

## 文件结构

```
huabang-printing-website/
├── _config.yml              # Jekyll 配置
├── Gemfile                  # Ruby 依赖
├── index.html               # 首页（所有模块内联）
├── css/
│   └── style.css            # 主样式文件
├── js/
│   ├── translations.js      # 中英双语切换
│   ├── form-validation.js  # 表单验证
│   └── supabase-client.js   # Supabase 集成
├── _includes/
│   ├── nav.html             # 顶部固定导航
│   ├── hero.html            # 英雄区
│   ├── products.html        # 产品分类
│   ├── cases.html           # 案例展示（6个占位图）
│   ├── faq.html             # FAQ 手风琴
│   ├── inquiry-form.html    # 内嵌询价表单
│   ├── message-board.html   # 留言板
│   └── footer.html          # 底部联系方式
├── _layouts/
│   └── default.html         # 页面模板
├── assets/
│   └── images/
│       ├── placeholder-*.jpg  # 6个案例占位图
│       └── logo.png          # Logo
└── docs/
    └── superpowers/
        └── specs/           # 设计规格（已创建）
```

---

## 任务列表

### 任务 1：初始化 Jekyll 项目

**文件：**
- 创建：`huabang-printing-website/_config.yml`
- 创建：`huabang-printing-website/Gemfile`
- 创建：`huabang-printing-website/index.html`

- [ ] **步骤 1：创建项目目录结构**

```bash
mkdir -p huabang-printing-website/{css,js,_includes,_layouts,assets/images}
cd huabang-printing-website
```

- [ ] **步骤 2：创建 _config.yml**

```yaml
title: 华邦印刷
description: 超低成本大宗印刷品定制 - 茶叶袋、咖啡袋、冷冻食品膜
lang: zh-CN
baseurl: ""
url: ""

sass:
  sass_dir: css
  style: compressed
```

- [ ] **步骤 3：创建 Gemfile**

```ruby
source 'https://rubygems.org'
gem 'github-pages', '~> 228', group: :jekyll_plugins
```

- [ ] **步骤 4：创建 index.html 骨架**

```html
---
layout: default
title: 华邦印刷 - 大宗印刷品定制
---
<div id="main-content">
  <!-- 各模块通过 _includes 引入 -->
</div>
```

- [ ] **步骤 5：初始化 git 并 commit**

```bash
git init
git add .
git commit -m "chore: initialize Jekyll project structure"
```

---

### 任务 2：实现 CSS 样式系统（温暖专业风）

**文件：**
- 创建：`huabang-printing-website/css/style.css`

- [ ] **步骤 1：创建 CSS 变量定义**

```css
:root {
  --bg-color: #faf8f5;
  --card-bg: #f5f5f0;
  --primary: #1E3A5F;
  --accent: #1E90FF;
  --text-secondary: #666666;
  --border: #e0ddd5;
  --white: #ffffff;
  --error: #dc3545;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Noto Sans SC', 'Source Han Sans', sans-serif;
  background-color: var(--bg-color);
  color: var(--primary);
  line-height: 1.6;
}
```

- [ ] **步骤 2：创建通用组件样式（按钮、卡片、输入框）**

```css
.btn-primary {
  background-color: var(--accent);
  color: white;
  padding: 12px 32px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-primary:hover {
  background-color: #1a7fd9;
}

.card {
  background: var(--card-bg);
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.form-input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--border);
  border-radius: 4px;
  font-size: 14px;
}

.form-input:focus {
  outline: none;
  border-color: var(--accent);
}

.required-mark {
  color: var(--error);
  margin-right: 4px;
}

.error-text {
  color: var(--error);
  font-size: 12px;
  display: none;
}

.form-input.error {
  border-color: var(--error);
}

.form-input.error + .error-text {
  display: block;
}
```

- [ ] **步骤 3：创建布局工具类**

```css
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.section {
  padding: 60px 0;
}

.section-title {
  font-size: 28px;
  text-align: center;
  margin-bottom: 40px;
  color: var(--primary);
}
```

- [ ] **步骤 4：Commit**

```bash
git add css/style.css
git commit -m "feat: add CSS style system with warm professional theme"
```

---

### 任务 3：实现顶部固定导航（含中英切换）

**文件：**
- 创建：`huabang-printing-website/_includes/nav.html`
- 创建：`huabang-printing-website/_layouts/default.html`
- 创建：`huabang-printing-website/js/translations.js`

- [ ] **步骤 1：创建 translations.js（双语切换逻辑）**

```javascript
const translations = {
  zh: {
    nav_home: '首页',
    nav_products: '产品',
    nav_cases: '案例',
    nav_faq: 'FAQ',
    hero_title: '超低成本大宗印刷品定制',
    hero_subtitle: '为跨境贸易企业提供一站式解决方案',
    btn_get_quote: '获取报价',
    btn_view_cases: '查看案例',
    stats_served: '已服务',
    stats_companies: '家企业',
    stats_countries: '覆盖',
    stats_nations: '个国家',
    products_title: '产品分类',
    cases_title: '案例展示',
    faq_title: '常见问题',
    form_title: '快速询价',
    form_company: '公司/称呼',
    form_email: '邮箱',
    form_phone: '电话',
    form_item: '物品',
    form_quantity: '数量',
    form_unit_price: '单价',
    form_other: '其他详细需求',
    form_submit: '提交询价',
    form_required: '必填项',
    message_title: '留言板',
    message_views: '已有',
    message_browsed: '人浏览',
    footer_contact: '联系我们',
    footer_rights: '版权所有'
  },
  en: {
    nav_home: 'Home',
    nav_products: 'Products',
    nav_cases: 'Cases',
    nav_faq: 'FAQ',
    hero_title: 'Ultra-Low Cost Bulk Printing',
    hero_subtitle: 'One-Stop Solution for Cross-Border Trade',
    btn_get_quote: 'Get Quote',
    btn_view_cases: 'View Cases',
    stats_served: 'Served',
    stats_companies: ' companies',
    stats_countries: 'Covering',
    stats_nations: ' countries',
    products_title: 'Product Categories',
    cases_title: 'Case Studies',
    faq_title: 'FAQ',
    form_title: 'Quick Inquiry',
    form_company: 'Company/Name',
    form_email: 'Email',
    form_phone: 'Phone',
    form_item: 'Item',
    form_quantity: 'Quantity',
    form_unit_price: 'Unit Price',
    form_other: 'Other Requirements',
    form_submit: 'Submit',
    form_required: 'Required',
    message_title: 'Message Board',
    message_views: '',
    message_browsed: ' people viewed',
    footer_contact: 'Contact Us',
    footer_rights: 'All Rights Reserved'
  }
};

let currentLang = 'zh';

function toggleLanguage() {
  currentLang = currentLang === 'zh' ? 'en' : 'zh';
  updatePageText();
  localStorage.setItem('lang', currentLang);
}

function updatePageText() {
  const t = translations[currentLang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.textContent = t[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key]) el.placeholder = t[key];
  });
  document.getElementById('lang-toggle').textContent = currentLang === 'zh' ? 'EN' : '中';
}

document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('lang');
  if (savedLang) {
    currentLang = savedLang;
    updatePageText();
  }
});
```

- [ ] **步骤 2：创建 _layouts/default.html**

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{ page.title }}</title>
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
  {% include nav.html %}
  {{ content }}
  {% include footer.html %}
  <script src="/js/translations.js"></script>
</body>
</html>
```

- [ ] **步骤 3：创建 _includes/nav.html**

```html
<nav class="fixed-nav">
  <div class="container nav-content">
    <div class="nav-logo">华邦印刷</div>
    <ul class="nav-menu">
      <li><a href="#hero" data-i18n="nav_home">首页</a></li>
      <li><a href="#products" data-i18n="nav_products">产品</a></li>
      <li><a href="#cases" data-i18n="nav_cases">案例</a></li>
      <li><a href="#faq" data-i18n="nav_faq">FAQ</a></li>
    </ul>
    <button id="lang-toggle" class="lang-btn" onclick="toggleLanguage()">EN</button>
  </div>
</nav>

<style>
.fixed-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: var(--white);
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  z-index: 1000;
}

.nav-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
}

.nav-logo {
  font-size: 20px;
  font-weight: bold;
  color: var(--primary);
}

.nav-menu {
  display: flex;
  list-style: none;
  gap: 30px;
}

.nav-menu a {
  text-decoration: none;
  color: var(--primary);
}

.lang-btn {
  background: none;
  border: 1px solid var(--border);
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
}
</style>
```

- [ ] **步骤 4：Commit**

```bash
git add _layouts/default.html _includes/nav.html js/translations.js
git commit -m "feat: add navigation with bilingual support"
```

---

### 任务 4：实现英雄区（Hero）

**文件：**
- 创建：`huabang-printing-website/_includes/hero.html`

- [ ] **步骤 1：创建 hero.html**

```html
<section id="hero" class="hero-section">
  <div class="container">
    <h1 class="hero-title" data-i18n="hero_title">超低成本大宗印刷品定制</h1>
    <p class="hero-subtitle" data-i18n="hero_subtitle">为跨境贸易企业提供一站式解决方案</p>
    <div class="hero-buttons">
      <a href="#inquiry" class="btn-primary" data-i18n="btn_get_quote">获取报价</a>
      <a href="#cases" class="btn-secondary" data-i18n="btn_view_cases">查看案例</a>
    </div>
    <div class="hero-stats">
      <span><span data-i18n="stats_served">已服务</span> <strong>500+</strong> <span data-i18n="stats_companies">家企业</span></span>
      <span class="divider">|</span>
      <span><span data-i18n="stats_countries">覆盖</span> <strong>30+</strong> <span data-i18n="stats_nations">个国家</span></span>
    </div>
  </div>
</section>

<style>
.hero-section {
  padding: 140px 0 80px;
  text-align: center;
  background: linear-gradient(180deg, var(--bg-color) 0%, var(--white) 100%);
}

.hero-title {
  font-size: 42px;
  margin-bottom: 16px;
  color: var(--primary);
}

.hero-subtitle {
  font-size: 20px;
  color: var(--text-secondary);
  margin-bottom: 32px;
}

.hero-buttons {
  display: flex;
  gap: 16px;
  justify-content: center;
  margin-bottom: 40px;
}

.btn-secondary {
  background: var(--white);
  color: var(--primary);
  padding: 12px 32px;
  border: 1px solid var(--primary);
  border-radius: 4px;
  text-decoration: none;
}

.hero-stats {
  font-size: 14px;
  color: var(--text-secondary);
}

.hero-stats .divider {
  margin: 0 16px;
}
</style>
```

- [ ] **步骤 2：更新 index.html 引入 hero**

```html
---
layout: default
title: 华邦印刷 - 大宗印刷品定制
---
{% include hero.html %}
<!-- 后续任务会添加其他模块 -->
```

- [ ] **步骤 3：Commit**

```bash
git add _includes/hero.html index.html
git commit -m "feat: add hero section"
```

---

### 任务 5：实现产品分类区

**文件：**
- 创建：`huabang-printing-website/_includes/products.html`

- [ ] **步骤 1：创建 products.html**

```html
<section id="products" class="section">
  <div class="container">
    <h2 class="section-title" data-i18n="products_title">产品分类</h2>
    <div class="products-grid">
      <div class="product-card card">
        <div class="product-image" style="background:#ddd;height:160px;border-radius:4px;display:flex;align-items:center;justify-content:center;color:#666;">茶叶袋</div>
        <h3 class="product-name">茶叶袋</h3>
      </div>
      <div class="product-card card">
        <div class="product-image" style="background:#ddd;height:160px;border-radius:4px;display:flex;align-items:center;justify-content:center;color:#666;">咖啡袋</div>
        <h3 class="product-name">咖啡袋</h3>
      </div>
      <div class="product-card card">
        <div class="product-image" style="background:#ddd;height:160px;border-radius:4px;display:flex;align-items:center;justify-content:center;color:#666;">冷冻食品膜</div>
        <h3 class="product-name">冷冻食品膜</h3>
      </div>
    </div>
  </div>
</section>

<style>
.products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.product-card {
  text-align: center;
  padding: 16px;
  cursor: pointer;
  transition: transform 0.2s;
}

.product-card:hover {
  transform: translateY(-4px);
}

.product-name {
  margin-top: 12px;
  font-size: 18px;
  color: var(--primary);
}
</style>
```

- [ ] **步骤 2：更新 index.html 在 hero 后添加 products**

```html
---
layout: default
title: 华邦印刷 - 大宗印刷品定制
---
{% include hero.html %}
{% include products.html %}
```

- [ ] **步骤 3：Commit**

```bash
git add _includes/products.html index.html
git commit -m "feat: add products section with 3 categories"
```

---

### 任务 6：实现案例展示区（6个占位图）

**文件：**
- 创建：`huabang-printing-website/_includes/cases.html`

- [ ] **步骤 1：创建 cases.html**

```html
<section id="cases" class="section" style="background:var(--card-bg);">
  <div class="container">
    <h2 class="section-title" data-i18n="cases_title">案例展示</h2>
    <div class="cases-grid">
      {% for i in (1..6) %}
      <div class="case-card card">
        <div class="case-image" style="background:#ddd;height:180px;border-radius:4px;"></div>
        <h3 class="case-name">案例 {{ i }}</h3>
      </div>
      {% endfor %}
    </div>
  </div>
</section>

<style>
.cases-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.case-card {
  padding: 12px;
}

.case-name {
  margin-top: 12px;
  font-size: 16px;
  text-align: center;
  color: var(--primary);
}
</style>
```

- [ ] **步骤 2：更新 index.html 添加 cases**

```html
{% include hero.html %}
{% include products.html %}
{% include cases.html %}
```

- [ ] **步骤 3：Commit**

```bash
git add _includes/cases.html index.html
git commit -m "feat: add cases section with 6 placeholder items"
```

---

### 任务 7：实现 FAQ 手风琴组件

**文件：**
- 创建：`huabang-printing-website/_includes/faq.html`

- [ ] **步骤 1：创建 faq.html**

```html
<section id="faq" class="section">
  <div class="container">
    <h2 class="section-title" data-i18n="faq_title">常见问题</h2>
    <div class="faq-list">
      <div class="faq-item">
        <button class="faq-question" onclick="toggleFaq(this)">
          最低起订量是多少？
          <span class="faq-icon">▼</span>
        </button>
        <div class="faq-answer">我们的最低起订量为 1000 件。具体根据产品类型和材质而定。</div>
      </div>
      <div class="faq-item">
        <button class="faq-question" onclick="toggleFaq(this)">
          交货周期多长？
          <span class="faq-icon">▼</span>
        </button>
        <div class="faq-answer">标准交货周期为 7-14 天。加急服务可缩短至 3-5 天。</div>
      </div>
      <div class="faq-item">
        <button class="faq-question" onclick="toggleFaq(this)">
          支持哪些文件格式？
          <span class="faq-icon">▼</span>
        </button>
        <div class="faq-answer">我们支持 PDF、AI、PSD、CDR 等常见设计格式。</div>
      </div>
      <div class="faq-item">
        <button class="faq-question" onclick="toggleFaq(this)">
          可以打样吗？
          <span class="faq-icon">▼</span>
        </button>
        <div class="faq-answer">是的，我们提供打样服务。打样费用将在确认订单后抵扣。</div>
      </div>
      <div class="faq-item">
        <button class="faq-question" onclick="toggleFaq(this)">
          运费怎么算？
          <span class="faq-icon">▼</span>
        </button>
        <div class="faq-answer">运费根据订单重量、体积和目的地计算。批量订单可享免运费优惠。</div>
      </div>
    </div>
  </div>
</section>

<style>
.faq-list {
  max-width: 800px;
  margin: 0 auto;
}

.faq-item {
  border-bottom: 1px solid var(--border);
}

.faq-question {
  width: 100%;
  padding: 20px 0;
  background: none;
  border: none;
  text-align: left;
  font-size: 16px;
  color: var(--primary);
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.faq-icon {
  font-size: 12px;
  transition: transform 0.2s;
}

.faq-answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s;
  padding-bottom: 0;
  color: var(--text-secondary);
}

.faq-item.open .faq-answer {
  max-height: 200px;
  padding-bottom: 20px;
}

.faq-item.open .faq-icon {
  transform: rotate(180deg);
}
</style>

<script>
function toggleFaq(el) {
  const item = el.parentElement;
  item.classList.toggle('open');
}
</script>
```

- [ ] **步骤 2：更新 index.html 添加 faq**

```html
{% include hero.html %}
{% include products.html %}
{% include cases.html %}
{% include faq.html %}
```

- [ ] **步骤 3：Commit**

```bash
git add _includes/faq.html index.html
git commit -m "feat: add FAQ accordion component"
```

---

### 任务 8：实现内嵌询价表单（含验证）

**文件：**
- 创建：`huabang-printing-website/_includes/inquiry-form.html`
- 创建：`huabang-printing-website/js/form-validation.js`

- [ ] **步骤 1：创建 inquiry-form.html**

```html
<section id="inquiry" class="section" style="background:var(--card-bg);">
  <div class="container">
    <h2 class="section-title" data-i18n="form_title">快速询价</h2>
    <form id="inquiry-form" class="inquiry-form" onsubmit="return validateForm(event)">
      <div class="form-row">
        <div class="form-group">
          <label><span class="required-mark">*</span><span data-i18n="form_company">公司/称呼</span></label>
          <input type="text" name="company" class="form-input" data-i18n-placeholder="form_company" required>
          <span class="error-text" data-i18n="form_required">必填项</span>
        </div>
        <div class="form-group">
          <label><span class="required-mark">*</span><span data-i18n="form_email">邮箱</span></label>
          <input type="email" name="email" class="form-input" data-i18n-placeholder="form_email" required>
          <span class="error-text" data-i18n="form_required">必填项</span>
        </div>
        <div class="form-group">
          <label><span class="required-mark">*</span><span data-i18n="form_phone">电话</span></label>
          <input type="tel" name="phone" class="form-input" data-i18n-placeholder="form_phone" required>
          <span class="error-text" data-i18n="form_required">必填项</span>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label><span class="required-mark">*</span><span data-i18n="form_item">物品</span></label>
          <select name="item" class="form-input" required>
            <option value="">请选择</option>
            <option value="茶叶袋">茶叶袋</option>
            <option value="咖啡袋">咖啡袋</option>
            <option value="冷冻食品膜">冷冻食品膜</option>
            <option value="其他">其他</option>
          </select>
          <span class="error-text" data-i18n="form_required">必填项</span>
        </div>
        <div class="form-group">
          <label><span class="required-mark">*</span><span data-i18n="form_quantity">数量</span></label>
          <input type="number" name="quantity" class="form-input" min="1" required>
          <span class="error-text" data-i18n="form_required">必填项</span>
        </div>
        <div class="form-group">
          <label><span class="required-mark">*</span><span data-i18n="form_unit_price">单价</span></label>
          <input type="number" name="unit_price" class="form-input" step="0.01" required>
          <span class="error-text" data-i18n="form_required">必填项</span>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group full-width">
          <label><span data-i18n="form_other">其他详细需求</span></label>
          <textarea name="other" class="form-input" rows="4" data-i18n-placeholder="form_other"></textarea>
        </div>
      </div>
      <div class="form-submit">
        <button type="submit" class="btn-primary" data-i18n="form_submit">提交询价</button>
      </div>
    </form>
  </div>
</section>

<style>
.inquiry-form {
  max-width: 900px;
  margin: 0 auto;
  background: var(--white);
  padding: 40px;
  border-radius: 8px;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 20px;
}

.form-group {
  position: relative;
}

.form-group.full-width {
  grid-column: span 3;
}

.form-group label {
  display: block;
  margin-bottom: 6px;
  font-size: 14px;
}

.form-submit {
  text-align: center;
  margin-top: 20px;
}
</style>
```

- [ ] **步骤 2：创建 form-validation.js**

```javascript
function validateForm(event) {
  event.preventDefault();
  const form = document.getElementById('inquiry-form');
  const requiredFields = form.querySelectorAll('[required]');
  let isValid = true;

  requiredFields.forEach(field => {
    const errorSpan = field.nextElementSibling;
    if (!field.value.trim()) {
      field.classList.add('error');
      if (errorSpan && errorSpan.classList.contains('error-text')) {
        errorSpan.style.display = 'block';
      }
      isValid = false;
    } else {
      field.classList.remove('error');
      if (errorSpan && errorSpan.classList.contains('error-text')) {
        errorSpan.style.display = 'none';
      }
    }
  });

  if (isValid) {
    submitForm(form);
  }

  return false;
}

function submitForm(form) {
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  console.log('Form submitted:', data);

  // 这里调用 Supabase 提交逻辑
  // saveInquiryToSupabase(data);

  alert('询价提交成功！我们将在 24 小时内与您联系。');
  form.reset();
}
```

- [ ] **步骤 3：更新 index.html 添加 inquiry-form 和 script**

```html
{% include hero.html %}
{% include products.html %}
{% include cases.html %}
{% include faq.html %}
{% include inquiry-form.html %}
```

- [ ] **步骤 4：在 default.html 中引入 form-validation.js**

在 body 闭合标签前添加：
```html
<script src="/js/form-validation.js"></script>
```

- [ ] **步骤 5：Commit**

```bash
git add _includes/inquiry-form.html js/form-validation.js _layouts/default.html index.html
git commit -m "feat: add inquiry form with validation"
```

---

### 任务 9：配置 Supabase 后端（询价表单存储）

**文件：**
- 创建：`huabang-printing-website/js/supabase-client.js`

- [ ] **步骤 1：创建 supabase-client.js**

```javascript
const SUPABASE_URL = 'YOUR_SUPABASE_URL';
const SUPABASE_KEY = 'YOUR_SUPABASE_ANON_KEY';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

async function saveInquiry(data) {
  const { data: result, error } = await supabase
    .from('inquiries')
    .insert([
      {
        company: data.company,
        email: data.email,
        phone: data.phone,
        item: data.item,
        quantity: data.quantity,
        unit_price: data.unit_price,
        other: data.other,
        created_at: new Date().toISOString()
      }
    ]);

  if (error) {
    console.error('Error saving inquiry:', error);
    return false;
  }
  return true;
}

async function loadMessages() {
  const { data: messages, error } = await supabase
    .from('messages')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(10);

  if (error) {
    console.error('Error loading messages:', error);
    return [];
  }
  return messages;
}

async function saveMessage(data) {
  const { data: result, error } = await supabase
    .from('messages')
    .insert([
      {
        company: data.company,
        email: data.email,
        phone: data.phone,
        item: data.item,
        quantity: data.quantity,
        unit_price: data.unit_price,
        other: data.other,
        views: 0,
        created_at: new Date().toISOString()
      }
    ]);

  if (error) {
    console.error('Error saving message:', error);
    return false;
  }
  return true;
}

async function incrementViews(messageId) {
  const { data, error } = await supabase.rpc('increment_message_views', {
    message_id: messageId
  });
}

window.saveInquiryToSupabase = saveInquiry;
window.loadMessages = loadMessages;
window.saveMessageToSupabase = saveMessage;
window.incrementMessageViews = incrementViews;
```

- [ ] **步骤 2：在 default.html 中引入 Supabase SDK**

在 head 中添加：
```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
```

在 body 底部添加：
```html
<script src="/js/supabase-client.js"></script>
```

- [ ] **步骤 3：更新 form-validation.js 中的 submitForm 调用 Supabase**

```javascript
async function submitForm(form) {
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  const success = await saveInquiry(data);

  if (success) {
    alert('询价提交成功！我们将在 24 小时内与您联系。');
    form.reset();
  } else {
    alert('提交失败，请稍后重试。');
  }
}
```

- [ ] **步骤 4：Commit**

```bash
git add js/supabase-client.js _layouts/default.html js/form-validation.js
git commit -m "feat: integrate Supabase backend for form storage"
```

---

### 任务 10：实现留言板（含隐私展示）

**文件：**
- 创建：`huabang-printing-website/_includes/message-board.html`
- 创建：`huabang-printing-website/message.html`（留言详情页）

- [ ] **步骤 1：创建 message-board.html**

```html
<section id="message-board" class="section">
  <div class="container">
    <h2 class="section-title" data-i18n="message_title">留言板</h2>
    <div id="messages-container" class="messages-grid">
      <!-- 动态加载留言 -->
    </div>
    <div class="message-pagination">
      <button class="btn-secondary" onclick="loadMoreMessages()">加载更多</button>
    </div>
  </div>
</section>

<style>
.messages-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.message-card {
  background: var(--card-bg);
  padding: 20px;
  border-radius: 8px;
}

.message-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
}

.message-company {
  font-weight: bold;
  color: var(--primary);
}

.message-item {
  color: var(--text-secondary);
  font-size: 14px;
  margin-bottom: 8px;
}

.message-price {
  font-size: 14px;
  color: var(--text-secondary);
}

.message-price::before {
  content: '单价: ';
}

.message-quantity {
  font-size: 14px;
  color: var(--text-secondary);
}

.message-quantity::before {
  content: '数量: ';
}

.message-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--border);
}

.message-views {
  font-size: 12px;
  color: var(--text-secondary);
}

.message-btn {
  background: var(--accent);
  color: white;
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
  text-decoration: none;
}

.message-btn:hover {
  background: #1a7fd9;
}
</style>

<script>
function maskPrice(price) {
  const digits = String(Math.floor(price)).length;
  return '*'.repeat(digits);
}

function maskCompany(name) {
  if (name.length <= 2) return name + '***';
  return name.substring(0, Math.ceil(name.length / 2)) + '***';
}

function maskContact(contact) {
  return '***';
}

function renderMessages(messages) {
  const container = document.getElementById('messages-container');
  container.innerHTML = messages.map(msg => `
    <div class="message-card">
      <div class="message-header">
        <span class="message-company">${maskCompany(msg.company)}</span>
        <span class="message-item">需要采购: ${msg.item}</span>
      </div>
      <div class="message-price">${maskPrice(msg.unit_price)}</div>
      <div class="message-quantity">${msg.quantity}-${msg.quantity * 2}</div>
      <div class="message-footer">
        <span class="message-views">${msg.views || 0} 人浏览</span>
        <div>
          <a href="/message.html?id=${msg.id}" class="message-btn">查看详情</a>
          <a href="#inquiry" class="message-btn" style="margin-left:8px;">我要询价</a>
        </div>
      </div>
    </div>
  `).join('');
}

async function loadMessages() {
  const messages = await window.loadMessages();
  renderMessages(messages);
}

document.addEventListener('DOMContentLoaded', loadMessages);
</script>
```

- [ ] **步骤 2：创建 message.html（留言详情页）**

```html
---
layout: default
title: 留言详情 - 华邦印刷
---
<div class="message-detail-page">
  <div class="container">
    <a href="/" class="back-link">← 返回首页</a>
    <div id="message-content" class="message-detail-card">
      <!-- 动态加载留言详情 -->
    </div>
  </div>
</div>

<style>
.message-detail-page {
  padding: 100px 0 40px;
}

.back-link {
  color: var(--accent);
  text-decoration: none;
  margin-bottom: 20px;
  display: inline-block;
}

.message-detail-card {
  background: var(--card-bg);
  padding: 40px;
  border-radius: 8px;
  max-width: 600px;
  margin: 0 auto;
}

.message-detail-card h2 {
  margin-bottom: 20px;
}
</style>

<script>
async function loadMessageDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');

  if (!id) {
    document.getElementById('message-content').innerHTML = '<p>留言不存在</p>';
    return;
  }

  const { data: messages, error } = await supabase
    .from('messages')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !messages) {
    document.getElementById('message-content').innerHTML = '<p>留言不存在</p>';
    return;
  }

  await window.incrementMessageViews(id);

  document.getElementById('message-content').innerHTML = `
    <h2>留言详情</h2>
    <p><strong>公司:</strong> ${maskCompany(messages.company)}</p>
    <p><strong>物品:</strong> ${messages.item}</p>
    <p><strong>单价:</strong> ${maskPrice(messages.unit_price)}</p>
    <p><strong>数量:</strong> ${messages.quantity}-${messages.quantity * 2}</p>
    ${messages.other ? `<p><strong>详细需求:</strong> ${messages.other}</p>` : ''}
    <p class="message-views" style="margin-top:20px;">已有 ${(messages.views || 0) + 1} 人浏览</p>
  `;
}

document.addEventListener('DOMContentLoaded', loadMessageDetail);
</script>
```

- [ ] **步骤 3：更新 index.html 添加 message-board**

```html
{% include hero.html %}
{% include products.html %}
{% include cases.html %}
{% include faq.html %}
{% include inquiry-form.html %}
{% include message-board.html %}
```

- [ ] **步骤 4：Commit**

```bash
git add _includes/message-board.html message.html index.html
git commit -m "feat: add message board with privacy masking"
```

---

### 任务 11：实现全局统计（首页显示总询价数）

**文件：**
- 修改：`huabang-printing-website/_includes/hero.html`
- 修改：`huabang-printing-website/js/supabase-client.js`

- [ ] **步骤 1：更新 supabase-client.js 添加全局统计函数**

```javascript
async function getTotalInquiryCount() {
  const { count, error } = await supabase
    .from('inquiries')
    .select('*', { count: 'exact', head: true });

  if (error) {
    console.error('Error getting count:', error);
    return 0;
  }
  return count || 0;
}
```

- [ ] **步骤 2：更新 hero.html 添加动态统计**

```html
<div class="hero-stats">
  <span><span data-i18n="stats_served">已服务</span> <strong id="total-companies">500+</strong> <span data-i18n="stats_companies">家企业</span></span>
  <span class="divider">|</span>
  <span><span data-i18n="stats_countries">覆盖</span> <strong>30+</strong> <span data-i18n="stats_nations">个国家</span></span>
</div>

<script>
async function updateStats() {
  const count = await getTotalInquiryCount();
  document.getElementById('total-companies').textContent = (count + 500) + '+';
}

document.addEventListener('DOMContentLoaded', updateStats);
</script>
```

- [ ] **步骤 3：Commit**

```bash
git add _includes/hero.html js/supabase-client.js
git commit -m "feat: add dynamic global statistics from Supabase"
```

---

### 任务 12：创建底部联系方式

**文件：**
- 创建：`huabang-printing-website/_includes/footer.html`

- [ ] **步骤 1：创建 footer.html**

```html
<footer class="footer">
  <div class="container footer-content">
    <div class="footer-section">
      <h3 data-i18n="footer_contact">联系我们</h3>
      <p>邮箱: contact@example.com</p>
      <p>电话: +86 123 4567 8901</p>
    </div>
    <div class="footer-section">
      <p class="copyright">© 2026 华邦印刷 <span data-i18n="footer_rights">版权所有</span></p>
    </div>
  </div>
</footer>

<style>
.footer {
  background: var(--primary);
  color: var(--white);
  padding: 40px 0;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer-section h3 {
  font-size: 18px;
  margin-bottom: 12px;
}

.footer-section p {
  font-size: 14px;
  margin-bottom: 8px;
}

.copyright {
  color: rgba(255,255,255,0.7);
}
</style>
```

- [ ] **步骤 2：更新 _layouts/default.html**

```html
<body>
  {% include nav.html %}
  {{ content }}
  {% include footer.html %}
  <!-- 引入 JS 脚本 -->
</body>
```

- [ ] **步骤 3：Commit**

```bash
git add _includes/footer.html _layouts/default.html
git commit -m "feat: add footer with contact information"
```

---

### 任务 13：测试响应式布局（移动端）

- [ ] **步骤 1：添加响应式媒体查询到 style.css**

```css
@media (max-width: 768px) {
  .container {
    padding: 0 15px;
  }

  .nav-menu {
    display: none;
  }

  .hero-title {
    font-size: 28px;
  }

  .hero-subtitle {
    font-size: 16px;
  }

  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }

  .products-grid,
  .cases-grid,
  .messages-grid {
    grid-template-columns: 1fr;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .form-group.full-width {
    grid-column: span 1;
  }

  .inquiry-form {
    padding: 20px;
  }

  .footer-content {
    flex-direction: column;
    text-align: center;
  }
}
```

- [ ] **步骤 2：在移动端浏览器测试所有组件**

测试项：
- [ ] 导航固定 + 中英切换
- [ ] 英雄区 CTA 按钮跳转
- [ ] 产品分类卡片点击
- [ ] FAQ 手风琴展开/收起
- [ ] 表单验证（空白提交显示"必填项"）
- [ ] 表单提交成功提示
- [ ] 留言板加载和展示
- [ ] 留言详情页阅读量递增

- [ ] **步骤 3：Commit**

```bash
git add css/style.css
git commit -m "feat: add responsive styles for mobile"
```

---

### 任务 14：部署到 GitHub Pages

- [ ] **步骤 1：创建 GitHub 仓库**

```bash
git remote add origin https://github.com/USERNAME/huabang-printing-website.git
git branch -M main
git push -u origin main
```

- [ ] **步骤 2：在 GitHub 仓库设置中启用 GitHub Pages**

Settings → Pages → Source: main branch

- [ ] **步骤 3：验证部署**

访问 `https://USERNAME.github.io/huabang-printing-website`

- [ ] **步骤 4：Commit**

```bash
git tag "v1.0.0"
git push origin main --tags
```

---

## 规格覆盖度检查

| 规格章节 | 对应任务 |
|----------|----------|
| 2. 视觉风格 | 任务 2 |
| 4.1 中英双语切换 | 任务 3 |
| 4.2 顶部固定导航 | 任务 3 |
| 4.3 英雄区 | 任务 4 |
| 4.4 产品分类 | 任务 5 |
| 4.5 案例展示 | 任务 6 |
| 4.6 FAQ | 任务 7 |
| 4.7 内嵌询价表单 | 任务 8 |
| 4.8 留言板 | 任务 10 |
| 4.9 底部联系方式 | 任务 12 |
| 全局统计 | 任务 11 |
| 响应式布局 | 任务 13 |
| 部署到 GitHub Pages | 任务 14 |

---

## 执行交接

计划已完成并保存到 `docs/superpowers/plans/2026-05-20-printing-company-implementation.md`。

两种执行方式：

**1. 子代理驱动（推荐）** - 每个任务调度一个新的子代理，任务间进行审查，快速迭代

**2. 内联执行** - 在当前会话中使用 executing-plans 执行任务，批量执行并设有检查点

选哪种方式？