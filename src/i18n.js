// src/i18n.js

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpApi from 'i18next-http-backend'; // 导入 HTTP 后端

i18n
  .use(HttpApi) // 使用 HTTP 后端从 public/locales 加载文件
  .use(LanguageDetector) // 自动检测浏览器语言
  .use(initReactI18next) // 将 i18n 实例传递给 react-i18next
  .init({
    supportedLngs: ['en', 'zh'], // 支持的语言
    lng: "zh", // 默认语言
    fallbackLng: "en", // 备用语言
    detection: {
      order: ['queryString', 'cookie', 'localStorage', 'navigator', 'htmlTag'],
      caches: ['cookie', 'localStorage'], // 缓存用户的语言选择
    },
    backend: {
      loadPath: '/locales/{{lng}}/translation.json', // 翻译文件的路径
    },
    interpolation: {
      escapeValue: false // React 已经可以防止 XSS 攻击
    }
  });

export default i18n;