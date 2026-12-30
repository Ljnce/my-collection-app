import React, { useRef } from 'react';
import './Card.css';

type CardProps = {
    cardsData: any[];
    openModalImage: (modalImage: string) => void; 
};

export default function Card({
        cardsData,
        openModalImage
    }:CardProps) {
    const isTransitionInProgress = useRef(false); // use .current for the ref; ref help to maintain the same result on re-render

    const formatted = new Intl.DateTimeFormat("it-IT", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        timeZone: "Europe/Rome"
    });

    const cleanDate = (data) => {
        const date = new Date(data.replace(/\s*\(.*\)$/, ""));
        return formatted.format(date);
    }

    const ontransitionend = (e) => {
        if (e.propertyName !== 'grid-template-rows') return;
        const target = e.target;
        target.removeEventListener('transitionend', ontransitionend);
        target.classList.toggle('show');
        isTransitionInProgress.current = false;
      }
    
    const showDescription = (e) => {
        if (isTransitionInProgress.current) return;
        isTransitionInProgress.current = true;    
        const target = e.currentTarget;
        const center = target.querySelector('.mnc-cards__card-center') as HTMLElement | null;
        center?.addEventListener('transitionend', ontransitionend);
        target.classList.toggle('open');    
    }

    return (
        <>
            <div className="mnc-cards"
                style={{"--paragraphs-length": 6} as React.CSSProperties}
            >
                {cardsData.map((cardData, index) => (
                    <div key={index}
                        onClick={!cardData.comingSoon ? showDescription : undefined}
                        role={!cardData.comingSoon ? 'button' : undefined}
                        tabIndex={!cardData.comingSoon ? 0 : undefined}
                        className={`mnc-cards__card ${cardData.comingSoon ? 'mnc-coming-soon' : ''}`}
                        style={{"--card-index": index} as React.CSSProperties}
                    >
                        <div className="mnc-cards__card-wrapper">
                            <div className="mnc-cards__card-inner">
                                <div className="mnc-cards__card-title">
                                    <h2>{cardData.title} <span>({cardData.lang})</span></h2>
                                </div>
                                <div className='"mnc-cards__card-description'>
                                    <p>{cardData.description}</p>
                                </div>
                                <div className="mnc-cards__card-center">
                                    <div className="mnc-cards__card-center-inner">
                                        <div className='mnc-cards__card-center-info'>
                                            <div className='mnc-cards__card-center-info--left'>
                                                <p style={{"--paragraph-index": '0'} as React.CSSProperties}><span>Paid:</span> {cardData.paid}€</p>
                                                <p style={{"--paragraph-index": '1'} as React.CSSProperties}><span>Value:</span> {cardData.value}€</p>
                                                <p style={{"--paragraph-index": '2'} as React.CSSProperties}><span>Condition:</span> {cardData.condition}</p>
                                                <p style={{"--paragraph-index": '3'} as React.CSSProperties}><span>Quantity:</span> {cardData.quantity}</p>
                                                {cardData.grade && <p style={{"--paragraph-index": '4'} as React.CSSProperties}><span>Grade:</span> {cardData.grade}</p>}
                                                {
                                                cardData.starred &&
                                                <svg className='mnc-cards__card-center-starred' 
                                                    width="16px" 
                                                    height="16px" 
                                                    viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    <polygon points="50,6 61,35 94,35 68,56 78,89 50,70 22,89 32,56 6,35 39,35" 
                                                    fill="#000000" 
                                                    stroke="#FFFFFF" 
                                                    strokeWidth="3" 
                                                    strokeLinejoin="round" 
                                                    />
                                                </svg>
                                                }
                                            </div>
                                            <div className='mnc-cards__card-center-info--right'>
                                                {cardData.imageId && <div className='mnc-cards__card-center-image'
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        openModalImage(cardData.imageId);
                                                    }}
                                                >
                                                    <img src={cardData.imageId} alt={cardData.title} />
                                                </div>
                                                }
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mnc-cards__card-labels">
                                    <span className='mnc-button'>{cardData.serie} <span>{cardData.tag}</span></span>
                                    <small>Release date: {cleanDate(cardData.release)}</small>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
