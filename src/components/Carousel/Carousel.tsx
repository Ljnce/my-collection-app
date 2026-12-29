import React, 
{
  useEffect, 
  useRef
} from 'react';
import './Carousel.css';

type CarouselProps = {
  carouselCards: any[];
};

export default function Carousel({carouselCards}: CarouselProps) {
  const carouselRef = useRef(null); // the current modal container
  const carouselContainer = carouselRef.current as HTMLElement | null;  

  /*
    Add custom css class for
    prevent on init load FUOC
  */
  useEffect(() => {

  },[carouselCards]);

  return (
    <>
      <div 
        className="mnc-carousel"
        ref={carouselRef}
      >
        <div className="mnc-carousel__cards">
          {carouselCards.map((carouselCard, index) => (
            <div 
              key={index}
              className="mnc-carousel__card"
            >
              <div className="mnc-carousel__card-image">
                <img src={carouselCard.imageId} 
                  alt={carouselCard.title}
                />
              </div>
              <div className="mnc-carousel__card-serie">
                <h3>{carouselCard.serie}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
