import React, {useEffect} from 'react';
import './Modal.css';

// 1. Definisci i parametri (props) che il componente riceve
type ModalProps = {
  src: string;
  onClose: () => void;
};

export default function Modal({src, onClose}: ModalProps) {
  useEffect(() => {
    if (src) {
      // L'azione parte automaticamente ogni volta che src cambia
      console.log('Open img');
    }
  }, [src]);

  return (
    <>
      <div className={`mnc-modal ${src ? 'is-visible' : ''}`}>
        <span onClick={onClose}>&#215;</span>
        <img src={src} 
          alt="mnc-logo"
        />
      </div>
    </>
  );
}
