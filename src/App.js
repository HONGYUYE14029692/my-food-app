// src/App.js (Final Version)

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import AddressListPage from './pages/AddressListPage/AddressListPage';
import AddressEditPage from './pages/AddressEditPage/AddressEditPage';
import CouponPage from './pages/CouponPage/CouponPage';
import CouponCenterPage from './pages/CouponCenterPage/CouponCenterPage';
import PersonalCenterPage from './pages/PersonalCenterPage/PersonalCenterPage';
import './App.css';

// 1. (修改) 只导入 i18n hook
import { useTranslation } from 'react-i18next';
// (LoadScript 已经删除了)

// (Key 和 libraries 已经删除了)

function App() {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'zh' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    // 2. (修改) <LoadScript> 已经移走了
    <Router>
      <div className="App">
        <nav style={{ padding: '10px', background: '#f0f0f0', borderBottom: '1px solid #ccc', textAlign: 'left' }}>
          <Link to="/" style={{ marginRight: '15px' }}>{t('HomePage')}</Link>
          <Link to="/addresses" style={{ marginRight: '15px' }}>{t('AddressList')}</Link>
          <Link to="/addresses/new" style={{ marginRight: '15px' }}>{t('AddNewAddress')}</Link>
          <Link to="/coupons" style={{ marginRight: '15px' }}>{t('Coupons')}</Link>
          <Link to="/me" style={{ marginRight: '15px' }}>{t('PersonalCenter.Title')}</Link>
          <button onClick={toggleLanguage} style={{ float: 'right' }}>
            {i18n.language === 'en' ? '切换到中文' : 'Switch to English'}
          </button>
        </nav>

        <Routes>
          <Route path="/addresses" element={<AddressListPage />} />
          <Route path="/addresses/new" element={<AddressEditPage />} />
          <Route path="/addresses/edit/:addressId" element={<AddressEditPage />} />
          <Route path="/coupons" element={<CouponPage />} />
          <Route path="/coupons/center" element={<CouponCenterPage />} />
          <Route path="/me" element={<PersonalCenterPage />} />
          <Route path="/" element={<h2>{t('Welcome')}</h2>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;