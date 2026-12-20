import React, 
{
  useEffect, 
  useRef
} from 'react';
import './Modal.css';

type ModalProps = {
  src: string;
  onClose: () => void;
};

export default function Modal({src, onClose}: ModalProps) {
  const modalRef = useRef(null); // the current modal container
  const modalContainer = modalRef.current as HTMLElement | null;  
  const image = modalContainer?.querySelector('img') as HTMLElement | null;

  /*
    Method that hide the modal image
    on close modal 
    before the end of the modal transition
    we use the animation with js
    beacuse we remove the img src only after
    the modal animation end for 
    prevent clear src glitch
  */
  const handleClose = () => {    
    const handleChangeTabAnimation = image?.animate(
      [
        { 
          clipPath: "inset(0 0% 0 0)" 
        }, 
        { 
          clipPath: "inset(0 100% 0 0)" 
        }
      ],
      { 
        duration: 300,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards" 
      },
    );

    if (handleChangeTabAnimation) {
      handleChangeTabAnimation.onfinish = () => {
        onClose?.(); 
      }
    }

    /*
      Method that clear the animation
      that is triggere with the js 
      animations API
    */
    const onModalAnimationEnd = (e) => {
      if (e.animationName !== 'hide-modal') return;
      
      handleChangeTabAnimation?.cancel();
      modalContainer?.classList.remove('mnc-modal--close');
      modalContainer?.removeEventListener('animationend', onModalAnimationEnd);
    }
    
    modalContainer?.addEventListener('animationend', onModalAnimationEnd);
  };

  /*
    Add custom css class for
    prevent on init load FUOC
  */
  useEffect(() => {
    if (!src) modalContainer?.classList.add('mnc-modal--close');
  }, [src]);

  return (
    <>
      <div 
        className={`mnc-modal ${src ? 'mnc-modal--open' : ''}`}
        ref={modalRef}
      >
        <span onClick={handleClose}>&#215;</span>
        <img src={src} 
          alt="mnc-logo"
        />
      </div>
    </>
  );
}
