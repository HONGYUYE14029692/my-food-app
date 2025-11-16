import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import AddressCard from '../../components/AddressCard/AddressCard';
import './AddressListPage.css';
// 1. 导入 i18n hook
import { useTranslation } from 'react-i18next';

const AddressListPage = () => {
  // 2. 初始化 t 函数
  const { t } = useTranslation();
  const [addresses, setAddresses] = useState([]);

  const fetchAddresses = async () => {
    try {
      const response = await axios.get('http://localhost:3004/addresses');
      setAddresses(response.data);
    } catch (error) {
      console.error("获取地址列表失败:", error);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []); 

  const handleDelete = async (idToDelete) => {
    // 3. 翻译 "删除确认" 弹窗
    if (window.confirm(t('DeleteConfirm'))) {
      try {
        await axios.delete(`http://localhost:3004/addresses/${idToDelete}`);
        fetchAddresses();
      } catch (error) {
        console.error("删除地址失败:", error);
      }
    }
  };

  return (
    <div className="address-list-page">
      <div className="list-container">
        {addresses.map((addr) => (
          <AddressCard
            key={addr.id}
            tag={addr.tag === '家' ? t('AddressForm.TagHome') : (addr.tag === '公司' ? t('AddressForm.TagCompany') : t('AddressForm.TagSchool'))} // 4. 翻译标签
            name={addr.name}
            phone={addr.phone}
            address={`${addr.detail} ${addr.room}`}
            isDefault={addr.isDefault}
            onDelete={() => handleDelete(addr.id)}
            addressId={addr.id} 
          />
        ))}
      </div>

      <div className="add-button-container">
        {/* 5. 翻译 "+ 新增地址" */}
        <Link to="/addresses/new" className="add-button-link">+ {t('AddNewAddress')}</Link>
      </div>
    </div>
  );
};

export default AddressListPage;