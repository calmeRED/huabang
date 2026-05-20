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