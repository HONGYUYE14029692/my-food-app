import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom'; 
import MapPicker from '../../components/MapPicker/MapPicker'; // 确保 MapPicker 导入了
import './AddressEditPage.css';
// 1. 导入 i18n hook
import { useTranslation } from 'react-i18next';

const AddressEditPage = () => {
  // 2. 初始化 t 函数
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { addressId } = useParams(); 
  const isEditMode = Boolean(addressId);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [detail, setDetail] = useState('');
  const [room, setRoom] = useState('');
  const [tag, setTag] = useState(t('AddressForm.TagHome')); // 3. 默认标签也使用翻译
  const [isDefault, setIsDefault] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      const fetchAddressData = async () => {
        try {
          const response = await axios.get(`http://localhost:3004/addresses/${addressId}`);
          const data = response.data;
          setName(data.name);
          setPhone(data.phone);
          setDetail(data.detail);
          setRoom(data.room);
          setTag(data.tag); // 这里的 tag 还是 "家", "公司"
          setIsDefault(data.isDefault);
        } catch (error) {
          console.error("获取地址详情失败:", error);
        }
      };
      
      fetchAddressData();
    }
    // (新) 我们需要让 useEffect 在 t 函数变化时也重新运行
    // (New) We need useEffect to re-run if the t function changes
  }, [isEditMode, addressId, t]);

  const handleSubmit = async (event) => {
    event.preventDefault(); 
    
    // 确保我们保存的是中文的 "家"、"公司" 或 "学校"
    let tagToSave = tag;
    if (tag === t('AddressForm.TagHome')) tagToSave = '家';
    if (tag === t('AddressForm.TagCompany')) tagToSave = '公司';
    if (tag === t('AddressForm.TagSchool')) tagToSave = '学校';

    const addressData = {
      name, phone, detail, room, 
      tag: tagToSave, // 4. 保存标准化的 tag
      isDefault
    };

    try {
      if (isEditMode) {
        await axios.put(`http://localhost:3004/addresses/${addressId}`, addressData);
      } else {
        await axios.post('http://localhost:3004/addresses', addressData);
      }
      navigate('/addresses');
    } catch (error) {
      console.error("保存地址失败:", error);
    }
  };

  // 5. 方便的变量
  const tagHome = t('AddressForm.TagHome');
  const tagCompany = t('AddressForm.TagCompany');
  const tagSchool = t('AddressForm.TagSchool');

  return (
    <div className="address-edit-page">
      {/* 6. 翻译标题 */}
      <h2>{isEditMode ? t('AddressForm.EditTitle') : t('AddressForm.AddTitle')}</h2>

      <form className="address-form" onSubmit={handleSubmit}>
        
        <div className="form-group">
          {/* 7. 翻译所有 labels 和 placeholders */}
          <label>{t('AddressForm.Recipient')}</label>
          <input 
            type="text" 
            placeholder={t('AddressForm.RecipientPlaceholder')}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label>{t('AddressForm.Phone')}</label>
          <input 
            type="tel" 
            placeholder={t('AddressForm.PhonePlaceholder')}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>{t('AddressForm.MapPicker')}</label>
          <MapPicker 
            onAddressSelect={(address) => {
              setDetail(address);
            }}
          />
        </div>
        
        <div className="form-group">
          <label>{t('AddressForm.DetailAddress')}</label>
          <textarea 
            rows="3" 
            placeholder={t('AddressForm.DetailAddressPlaceholder')}
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
          ></textarea>
        </div>

        <div className="form-group">
          <label>{t('AddressForm.Room')}</label>
          <input 
            type="text" 
            placeholder={t('AddressForm.RoomPlaceholder')}
            value={room}
            onChange={(e) => setRoom(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>{t('AddressForm.Tag')}</label>
          <div className="tag-group">
            {/* 8. 翻译标签按钮 */}
            <button 
              type="button" 
              className={`tag-btn ${tag === tagHome ? 'active' : ''}`}
              onClick={() => setTag(tagHome)}
            >{tagHome}</button>
            <button 
              type="button" 
              className={`tag-btn ${tag === tagCompany ? 'active' : ''}`}
              onClick={() => setTag(tagCompany)}
            >{tagCompany}</button>
            <button 
              type="button" 
              className={`tag-btn ${tag === tagSchool ? 'active' : ''}`}
              onClick={() => setTag(tagSchool)}
            >{tagSchool}</button>
          </div>
        </div>

        <div className="form-group switch-group">
          <label>{t('AddressForm.SetDefault')}</label>
          <input 
            type="checkbox" 
            className="switch"
            checked={isDefault}
            onChange={(e) => setIsDefault(e.target.checked)}
          />
        </div>

        <div className="form-actions">
          {/* 9. 翻译 "保存" 按钮 */}
          <button type="submit" className="save-button">{t('AddressForm.Save')}</button>
        </div>
      </form>
    </div>
  );
};

export default AddressEditPage;