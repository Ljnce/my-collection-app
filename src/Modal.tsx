import React, {useEffect, useRef} from 'react';
import './Modal.css';

// 1. Definisci i parametri (props) che il componente riceve
type ModalProps = {
  src: string;
  onClose: () => void;
};

export default function Modal({src, onClose}: ModalProps) {
  const containerRef = useRef(null);

  const handleClose = () => {
    const mainContainer = containerRef.current as HTMLElement | null;   
    const image = mainContainer?.querySelector('img') as HTMLElement | null;  
    const handleChangeTabAnimation = image?.animate(
      [
        { clipPath: "inset(0 0% 0 0)" }, 
        { clipPath: "inset(0 100% 0 0)" }
      ],
      { duration: 300, fill: "forwards" },
    );

    if (handleChangeTabAnimation) handleChangeTabAnimation.onfinish = () => {
      onClose?.(); 
      handleChangeTabAnimation.cancel()
    }
  };

  useEffect(() => {
    if (src) {
      // L'azione parte automaticamente ogni volta che src cambia
      console.log('Open img');
    }
  }, [src]);

  return (
    <>
      <div 
        className={`mnc-modal ${src ? 'is-visible' : ''}`}
        ref={containerRef}
      >
        <span onClick={handleClose}>&#215;</span>
        <img src={src} 
          alt="mnc-logo"
        />
      </div>
    </>
  );
}
