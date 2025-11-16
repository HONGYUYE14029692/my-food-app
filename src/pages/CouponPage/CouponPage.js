// src/pages/CouponPage/CouponPage.js (New Dynamic Version)

import React, { useState, useEffect } from 'react';
import CouponCard from '../../components/CouponCard/CouponCard';
import './CouponPage.css';
import { useTranslation } from 'react-i18next';
// 1. 导入 axios 和 Link
import axios from 'axios';
import { Link } from 'react-router-dom'; // 我们将把底部的链接改成 Link

const CouponPage = () => {
  const [activeTab, setActiveTab] = useState('unused');
  const { t } = useTranslation();

  // 2. 为红包和优惠券创建 state
  const [balance, setBalance] = useState(0);
  const [coupons, setCoupons] = useState([]);

  // 3. 使用 useEffect 在组件加载时获取所有数据
  useEffect(() => {
    // 获取红包余额
    const fetchRedPacket = async () => {
      try {
        const response = await axios.get('http://localhost:3004/red-packet');
        setBalance(response.data.balance);
      } catch (error) {
        console.error("获取红包余额失败:", error);
      }
    };

    // 获取优惠券列表
    const fetchCoupons = async () => {
      try {
        const response = await axios.get('http://localhost:3004/coupons');
        setCoupons(response.data);
      } catch (error) {
        console.error("获取优惠券列表失败:", error);
      }
    };

    fetchRedPacket();
    fetchCoupons();
  }, []); // 空数组 [] 意味着只在加载时运行一次

  // 4. (新) 根据当前 Tab 过滤优惠券
  const filteredCoupons = coupons.filter(c => c.type === activeTab);

  return (
    <div className="coupon-page">
      <div className="red-packet-card">
        <div className="red-packet-title">{t('CouponPage.RedPacketBalance')}</div>
        {/* 5. (修改) 使用动态 state 替换硬编码的 "12.50" */}
        <div className="red-packet-balance">¥ {balance.toFixed(2)}</div>
      </div>

      <div className="coupon-tabs">
        <button 
          className={`tab ${activeTab === 'unused' ? 'active' : ''}`}
          onClick={() => setActiveTab('unused')}
        >
          {/* 6. (修改) 动态计算数量 */}
          {t('CouponPage.TabUnused')} ({coupons.filter(c => c.type === 'unused').length})
        </button>
        <button 
          className={`tab ${activeTab === 'used' ? 'active' : ''}`}
          onClick={() => setActiveTab('used')}
        >
          {t('CouponPage.TabUsed')} ({coupons.filter(c => c.type === 'used').length})
        </button>
        <button 
          className={`tab ${activeTab === 'expired' ? 'active' : ''}`}
          onClick={() => setActiveTab('expired')}
        >
          {t('CouponPage.TabExpired')} ({coupons.filter(c => c.type === 'expired').length})
        </button>
      </div>

      <div className="coupon-list">
        {/* 7. (修改) 映射过滤后的优惠券列表 */}
        {filteredCoupons.map(coupon => (
          <CouponCard 
            key={coupon.id}
            amount={coupon.amount}
            condition={t(`CouponPage.${coupon.conditionKey}`)} // 从 i18n key 翻译
            scope={t(`CouponPage.${coupon.scopeKey}`)}       // 从 i18n key 翻译
            expiry={t(`CouponPage.${coupon.expiryKey}`)}      // 从 i18n key 翻译
            type={coupon.type}
          />
        ))}
      </div>

      {/* 8. (修改) 把 <div> 链接改成 React Router 的 <Link> */}
      <Link to="/coupons/center" className="coupon-center-link">
        {t('CouponPage.GoToCenter')}
      </Link>
    </div>
  );
};

export default CouponPage;