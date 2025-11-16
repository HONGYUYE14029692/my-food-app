// src/pages/PersonalCenterPage/PersonalCenterPage.js

import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom'; // 导入 Link 用于导航
import './PersonalCenterPage.css';

const PersonalCenterPage = () => {
  const { t } = useTranslation();

  // 模拟的用户信息
  const user = {
    name: "test-user",
    avatar: "https://via.assets.so/100", // 一个占位头像
  };

  return (
    <div className="personal-center-page">
      {/* 用户信息卡片 */}
      <div className="user-card">
        <img src={user.avatar} alt="avatar" className="avatar" />
        <div className="user-info">
          <div className="user-name">{t('PersonalCenter.HelloUser')}</div>
          <div className="user-details">
            <span>{t('PersonalCenter.MemberLevel')}</span> | <span>{t('PersonalCenter.Points')}</span>
          </div>
        </div>
      </div>

      {/* 导航菜单列表 [cite: 916-920] */}
      <div className="menu-list">
        <Link to="/orders" className="menu-item">
          <span>{t('PersonalCenter.MyOrders')}</span>
          <span>></span>
        </Link>

        {/* 链接到 M14 (地址管理) */}
        <Link to="/addresses" className="menu-item">
          <span>{t('PersonalCenter.MyAddresses')}</span>
          <span>></span>
        </Link>

        {/* 链接到 M15 (优惠券) */}
        <Link to="/coupons" className="menu-item">
          <span>{t('PersonalCenter.MyCoupons')}</span>
          <span>></span>
        </Link>

        <Link to="/service" className="menu-item">
          <span>{t('PersonalCenter.CustomerService')}</span>
          <span>></span>
        </Link>

        <Link to="/settings" className="menu-item">
          <span>{t('PersonalCenter.Settings')}</span>
          <span>></span>
        </Link>
      </div>

      {/* 退出登录按钮 */}
      <div className="logout-button-container">
        <button className="logout-button">{t('PersonalCenter.Logout')}</button>
      </div>
    </div>
  );
};

export default PersonalCenterPage;