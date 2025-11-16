// src/pages/CouponCenterPage/CouponCenterPage.js

import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import './CouponCenterPage.css';

// 这是一个新的可复用卡片，只在这个页面里用
const AvailableCouponCard = ({ coupon, onClaim, isClaimed }) => {
  const { t } = useTranslation();

  return (
    <div className="available-coupon-card">
      <div className="ac-left">
        <span className="ac-amount-currency">¥</span>
        <span className="ac-amount-value">{coupon.amount}</span>
      </div>
      <div className="ac-middle">
        <div className="ac-condition">{t(coupon.conditionKey)}</div>
        <div className="ac-scope">{t(coupon.scopeKey)}</div>
        <div className="ac-expiry">{t(coupon.expiryKey)}</div>
      </div>
      <div className="ac-right">
        <button 
          className={`claim-button ${isClaimed ? 'claimed' : ''}`}
          onClick={onClaim}
          disabled={isClaimed} // 如果已领取，则禁用
        >
          {isClaimed ? t('CouponCenter.Claimed') : t('CouponCenter.Claim')}
        </button>
        <div className="ac-remaining">
          {t('CouponCenter.Remaining', { count: coupon.remaining })}
        </div>
      </div>
    </div>
  );
};


const CouponCenterPage = () => {
  const { t } = useTranslation();
  const [availableCoupons, setAvailableCoupons] = useState([]);
  const [claimedIds, setClaimedIds] = useState([]); // 追踪已领取的 ID

  // 获取可领取的优惠券
  useEffect(() => {
    const fetchAvailableCoupons = async () => {
      try {
        const response = await axios.get('http://localhost:3004/available-coupons');
        setAvailableCoupons(response.data);
      } catch (error) {
        console.error("获取可领取优惠券失败:", error);
      }
    };
    fetchAvailableCoupons();
  }, []);

  // 处理“领取”
  const handleClaim = async (couponToClaim) => {
    try {
      // 1. 模拟将优惠券添加到用户的 "coupons" 列表
      //    我们把它从 "available" 类型改成 "unused"
      const newCouponForUser = {
        ...couponToClaim, // 复制所有数据
        id: `claimed-${couponToClaim.id}-${Date.now()}`, // 给它一个新 ID
        type: 'unused' // 把它设为 "未使用"
      };

      // 2. (模拟 API) 将这张新券 POST 到用户的优惠券列表
      await axios.post('http://localhost:3004/coupons', newCouponForUser);

      // 3. (更新 UI) 标记这张券为 "已领取"
      setClaimedIds(prevIds => [...prevIds, couponToClaim.id]);

      alert('领取成功！');

    } catch (error) {
      console.error("领取优惠券失败:", error);
      alert('领取失败，请稍后再试。');
    }
  };

  return (
    <div className="coupon-center-page">
      <h1 className="center-title">{t('CouponCenter.Title')}</h1>
      <div className="available-list">
        {availableCoupons.map(coupon => (
          <AvailableCouponCard 
            key={coupon.id}
            coupon={coupon}
            onClaim={() => handleClaim(coupon)}
            isClaimed={claimedIds.includes(coupon.id)} // 检查是否已领取
          />
        ))}
      </div>
    </div>
  );
};

export default CouponCenterPage;