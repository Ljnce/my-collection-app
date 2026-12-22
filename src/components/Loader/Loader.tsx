import React, {} from 'react';
import './Loader.css';
import blackLogoMnc from '../../assets/mnc-logo.png';

export default function Loader() {
  return (
    <>
     <div className='mnc-loading'>
        <img src={blackLogoMnc} 
          alt="mnc-logo"
        />
      </div>
    </>
  );
}
