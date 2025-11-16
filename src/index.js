// src/index.js (Final Version)

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './i18n'; // 导入 i18n 配置

// 1. (新) 导入 LoadScript
import { LoadScript } from '@react-google-maps/api';

// 2. (新) 把 Key 和 libraries 移到这里
const GOOGLE_MAPS_API_KEY = 'AIzaSyB60VHuTk76zKyAOlYXXs42jfhlMqxbF-0'; // 你的新 Key
const libraries = ['places', 'geocoding'];

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // 3. (新) 在 App 顶层只加载一次脚本
  //    (我们不在这里设置 language, 避免冲突)
  <LoadScript
    googleMapsApiKey={GOOGLE_MAPS_API_KEY}
    libraries={libraries}
  >
    <App />
  </LoadScript>
);