import React, 
{
  useEffect, 
  useRef
} from 'react';
import Carousel from '../Carousel/Carousel';
import './Modal.css';

type ModalProps = {
  src?: string | string[] | null;
  onClose: () => void;
};

export default function Modal({src, onClose}: ModalProps) {
  const modalRef = useRef(null); // the current modal container
  const modalContainer = modalRef.current as HTMLElement | null;  
  const image = modalContainer?.querySelector('.mnc-modal__content img') as HTMLElement | null;

  /*
    Method that hide the modal image
    on close modal 
    before the end of the modal transition
    we use the animation with js
    beacuse we remove the img src only after
    the modal animation end for 
    prevent clear src glitch
    !important:
    first of all hide the border and then
    clip image
  */
  const handleClose = () => {    
    modalContainer?.classList.add('mnc-modal--hide-border');
  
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
        fill: "forwards",
        delay: 300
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
      modalContainer?.classList.remove('mnc-modal--hide-border');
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
        <span className="mnc-modal__close"
          onClick={handleClose}
        >
          <svg xmlns="http://www.w3.org/2000/svg" 
            width="50" 
            height="50" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1.5"
          >
            <line 
              x1="18" 
              y1="6" 
              x2="6" 
              y2="18"
            ></line>
            <line x1="6" 
              y1="6" 
              x2="18" 
              y2="18"
            ></line>
          </svg>
        </span>

        <div className="mnc-modal__content">
          {Array.isArray(src) ? (
              <Carousel 
                carouselCards={src}
              />
            ) : (
              <img src={src} 
                alt="mnc-logo"
              />
            )
          }
        </div>
      </div>
    </>
  );
}
