// src/components/CouponCard/CouponCard.js

import React from 'react';
import './CouponCard.css';
const CouponCard = ({ amount, condition, scope, expiry, type = 'unused' }) => {
  return (
    <div className={`coupon-card ${type !== 'unused' ? 'expired' : ''}`}>
      <div className="coupon-left">
        <span className="amount-currency">¥</span>
        <span className="amount-value">{amount}</span>
      </div>
      <div className="coupon-right">
        <div className="coupon-condition">{condition}</div>
        <div className="coupon-scope">{scope}</div>
        <div className="coupon-expiry">{expiry}</div>
      </div>
      {/* 如果已过期或已使用，显示一个标记 */}
      {type === 'expired' && <div className="coupon-stamp expired-stamp">已过期</div>}
      {type === 'used' && <div className="coupon-stamp used-stamp">已使用</div>}
    </div>
  );
};

export default CouponCard;