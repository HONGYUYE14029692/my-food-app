// src/components/MapPicker/MapPicker.js (Final Version)

import React from 'react';
import { GoogleMap } from '@react-google-maps/api';

const mapContainerStyle = {
  width: '100%',
  height: '300px', 
  borderRadius: '4px',
};
const center = {
  lat: 22.3193, 
  lng: 114.1694 
};

const MapPicker = ({ onAddressSelect }) => {
  const mapRef = React.useRef(null);

  const onMapIdle = () => {
    if (mapRef.current) {
      const newCenter = mapRef.current.getCenter().toJSON();
      if (!window.google) return; 
      const geocoder = new window.google.maps.Geocoder();
      
      // (我们只请求默认语言 - 中文)
      geocoder.geocode({ location: newCenter, language: 'zh' }, (results, status) => {
        if (status === 'OK') {
          if (results[0]) {
            onAddressSelect(results[0].formatted_address);
          } else {
            console.warn('No results found');
          }
        } else {
          console.error('Geocoder failed due to: ' + status);
        }
      });
    }
  };

  return (
    // (没有 LoadScript, 没有 i18n)
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      center={center}
      zoom={12}
      onLoad={(map) => (mapRef.current = map)}
      onIdle={onMapIdle}
    >
      <div 
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -100%)',
          fontSize: '40px',
          color: 'red'
        }}
      >
        📍
      </div>
    </GoogleMap>
  );
};

export default MapPicker;