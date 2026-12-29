import React, { useEffect, useState, useRef } from 'react';
import './CollectionPage.css';
import Loader from './components/Loader/Loader';
import CollectionMenu from './components/Collection/Menu/CollectionMenu';
import CollectionNavbar from './components/Collection/Navbar/CollectionNavbar';
import Modal from './components/Modal/Modal';
import OnFireCollection from './components/Collection/OnFireCollection/onFireCollection';

type MyCollectionData = {
  category: string;
  comingSoon?: string;
  condition: string;
  description: string;
  imageId?: string;
  lang: string;
  grade?: string;
  paid: string;
  photo: string;
  quantity: string;
  release: string;
  serie: string;
  starred: boolean;
  tag: string;
  title: string;
  value: string;
};

// 1. Definisci i parametri (props) che il componente riceve
type CollezionePageProps = {
  categories: any[];
  currentCategory: string;
  onBack: () => void;
  onSetCategory: (category: string) => void; 
};

const API_TOKEN = import.meta.env.VITE_API_TOKEN;
const GOOGLE_SCRIPT_URL = import.meta.env.VITE_SCRIPT_URL;

const categoryCache = new Map<string, any[]>(); //cache data for bettere performance

export default function CollectionPage({ 
    categories, 
    currentCategory, 
    onBack, 
    onSetCategory 
  }: CollezionePageProps) {
  const [dati, setDati] = useState<MyCollectionData[]>([]);
  const [totalPrices, setTotalPrices] =  useState<object>({});
  const [topImages, setTopImages] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [modalImage, setModalImage] = useState<string | string[] | null>(null);
  const [errore, setErrore] = useState<string | null>(null);
  const isTransitionInProgress = useRef(false); // use .current for the ref; ref help to maintain the same result on re-render
  const apiToken = localStorage.getItem('my_api_token') as string;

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

  const getTotalPrices = (data) => {                        
    return {
      paid: data.reduce((acc, dato) => acc + +dato.paid, 0),
      value: data.reduce((acc, dato) => acc + +dato.value, 0),
    }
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

  useEffect(() => {
    const cachedData = categoryCache.get(currentCategory);
    if (cachedData) return;

    setLoading(true);

    async function getCollectionByCategory() {
      try {
        const url = currentCategory 
          ? `${GOOGLE_SCRIPT_URL}?token=${encodeURIComponent(apiToken)}&category=${encodeURIComponent(currentCategory)}` 
          : `${GOOGLE_SCRIPT_URL}`;    
    
        const response = await fetch(url);
        if (!response.ok) throw new Error("Errore nel recupero dei dati dal foglio");
    
        const data: MyCollectionData[] = await response.json();
        setDati(data);
        setTotalPrices(getTotalPrices(data));
        if (!categoryCache[currentCategory]) categoryCache.set(currentCategory, data);

        // Get top images
        const getTopImages = data.filter((dati, i) => dati.starred && dati.imageId).map(({ imageId, serie }) => ({
          imageId,
          serie,
        }));
      
        setTopImages(getTopImages);        

        setLoading(false);
        return data;
      } catch (err) {
        setErrore("Impossibile caricare i dati.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    
    getCollectionByCategory() 
    
  }, [currentCategory]); // Si riattiva in automatico se cambia la categoria

  useEffect(() => {
    const cachedData = categoryCache.get(currentCategory);
    if (cachedData) {
      setDati(cachedData);
      setTotalPrices(getTotalPrices(cachedData));
      // Get top images
      // Get top images
      const getTopImages = cachedData.filter((dati, i) => dati.starred && dati.imageId).map(({ imageId, serie }) => ({
        imageId,
        serie,
      }));
      setTopImages(getTopImages);        
    
      const cardsContainer = document.querySelector<HTMLElement>('.mnc-cards');
      cardsContainer?.classList.add('mnc-cards--from-cache');
      const handleChangeTabAnimation = cardsContainer?.animate(
        [
          { opacity: "0" }, 
          { opacity: "1" }
        ],
        { duration: 800, fill: "forwards" },
      );

      return () => handleChangeTabAnimation?.cancel();
    }
    
  }, [currentCategory]); // Si riattiva in automatico se cambia la categoria

  if (loading) {
    return (
      <Loader/> 
    )
  }

  if (errore) return <p>{errore}</p>;

  return (
    <>
      <CollectionMenu 
        activeCategory={currentCategory}
        goBack={onBack}
      />
      <div className="mnc-cards"
       style={{"--paragraphs-length": 6} as React.CSSProperties}
      >
        {dati.map((item, index) => (
          <div key={index}
            onClick={!item.comingSoon ? showDescription : undefined}
            role={!item.comingSoon ? 'button' : undefined}
            tabIndex={!item.comingSoon ? 0 : undefined}
            className={`mnc-cards__card ${item.comingSoon ? 'mnc-coming-soon' : ''}`}
            style={{"--card-index": index} as React.CSSProperties}
          >
            <div className="mnc-cards__card-wrapper">
              <div className="mnc-cards__card-inner">
                <div className="mnc-cards__card-title">
                  <h2>{item.title} <span>({item.lang})</span></h2>
                </div>
                <div className='"mnc-cards__card-description'>
                  <p>{item.description}</p>
                </div>
                <div className="mnc-cards__card-center">
                  <div className="mnc-cards__card-center-inner">
                    <div className='mnc-cards__card-center-info'>
                      <div className='mnc-cards__card-center-info--left'>
                        <p style={{"--paragraph-index": '0'} as React.CSSProperties}><span>Paid:</span> {item.paid}€</p>
                        <p style={{"--paragraph-index": '1'} as React.CSSProperties}><span>Value:</span> {item.value}€</p>
                        <p style={{"--paragraph-index": '2'} as React.CSSProperties}><span>Condition:</span> {item.condition}</p>
                        <p style={{"--paragraph-index": '3'} as React.CSSProperties}><span>Quantity:</span> {item.quantity}</p>
                        {item.grade && <p style={{"--paragraph-index": '4'} as React.CSSProperties}><span>Grade:</span> {item.grade}</p>}
                        {
                          item.starred &&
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
                        {item.imageId && <div className='mnc-cards__card-center-image'
                            onClick={(e) => {
                              e.stopPropagation();
                              setModalImage(item.imageId);
                            }}
                          >
                            <img src={item.imageId} alt={item.title} />
                          </div>
                        }
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mnc-cards__card-labels">
                  <span className='mnc-button'>{item.serie} <span>{item.tag}</span></span>
                  <small>Release date: {cleanDate(item.release)}</small>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <CollectionNavbar 
        categories={categories}
        activeCategory={currentCategory}
        onSelectCategory={(selectedCategory) => onSetCategory(selectedCategory)}
      />

      <div className="mnc-total-prices">
        <div className="mnc-total-prices__inner">
          <p><span className="mnc-total-prices__paid">Total paid: {totalPrices.paid} €</span></p>
          <p><span className="mnc-total-prices__value">Total amount: {totalPrices.value} €</span></p>
        </div>
      </div>

      {topImages.length > 0 &&
        <OnFireCollection
          openModal={() => setModalImage(topImages)}
        />
      }

      <Modal
        src={modalImage} 
        onClose={() => setModalImage(null)}
      />
    </>
  );
}
