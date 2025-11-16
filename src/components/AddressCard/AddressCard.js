import React from 'react';
import { Link } from 'react-router-dom';
import './AddressCard.css';
// 1. 导入 i18n hook
import { useTranslation } from 'react-i18next';

const AddressCard = ({ tag, name, phone, address, isDefault, onDelete, addressId }) => {
  // 2. 初始化 t 函数
  const { t } = useTranslation();

  return (
    <div className="address-card">
      <div className="card-left">
        <div className="card-info">
          <span className="info-name">{name}</span>
          <span className="info-phone">{phone}</span>
        </div>
        <div className="card-address">
          {/* 3. 翻译 "默认" */}
          {isDefault && <span className="tag-default">{t('AddressCard.Default')}</span>}
          <span className="tag">{tag}</span>
          <span className="address-text">{address}</span>
        </div>
      </div>
      <div className="card-right">
        {/* 4. 翻译 "编辑" */}
        <Link to={`/addresses/edit/${addressId}`} className="edit-button">
          {t('AddressCard.Edit')}
        </Link>
        
        {/* 5. 翻译 "删除" */}
        <button className="delete-button" onClick={onDelete}>
          {t('AddressCard.Delete')}
        </button>
      </div>
    </div>
  );
};

export default AddressCard;