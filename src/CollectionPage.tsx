import React, { useEffect, useState, useRef } from 'react';
import './CollectionPage.css';
import Loader from './components/Loader/Loader';
import CollectionMenu from './components/Collection/Menu/CollectionMenu';
import Card from './components/Collection/Card/Card';
import CollectionNavbar from './components/Collection/Navbar/CollectionNavbar';
import TotalPriceModal from './components/Collection/TotalPriceModal/TotalPriceModal';
import Modal from './components/Modal/Modal';
import OnFireCollection from './components/Collection/OnFireCollection/onFireCollection';

type MyCollectionData = {
  category: string;
  comingSoon?: string;
  condition: string;
  description: string;
  id: string;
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

const GOOGLE_SCRIPT_URL = import.meta.env.VITE_SCRIPT_URL;
// const categoryCache = new Map<string, any[]>(); //cache data for bettere performance
const MNERDC_BASE_CATEGORY_CACHE_KEY = 'mnerdc_categories_cache';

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
  const apiToken = localStorage.getItem('mnerdc_token') as string;

  const getTotalPrices = (cardsData) => {                        
    return {
      paid: cardsData.reduce((acc, dato) => acc + +dato.paid, 0),
      value: cardsData.reduce((acc, dato) => acc + +dato.value, 0),
    }
  }

  /*
    Method that set interactive elements like
    - Cards data
    - Set total price
    - Set Top images for the "on fire collection"
  */
  const setInteractiveElementsData = (data) => {
    setDati(data);
    setTotalPrices(getTotalPrices(data));

    const getTopImages = data.filter((dati, i) => dati.starred && dati.imageId).map(({ imageId, serie }) => ({
      imageId,
      serie,
    }));
  
    setTopImages(getTopImages);    
  }

  useEffect(() => {
    // const cachedData = categoryCache.get(currentCategory);
    const cachedData = localStorage.getItem(`${MNERDC_BASE_CATEGORY_CACHE_KEY}_${currentCategory}`);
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

        setInteractiveElementsData(data);
        // if (!categoryCache[currentCategory]) categoryCache.set(currentCategory, data);
        if (!localStorage.getItem(`${MNERDC_BASE_CATEGORY_CACHE_KEY}_${currentCategory}`)) {
          localStorage.setItem(`${MNERDC_BASE_CATEGORY_CACHE_KEY}_${currentCategory}`, JSON.stringify(data));
        }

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
    // const cachedData = categoryCache.get(currentCategory);
    const cachedData = localStorage.getItem(`${MNERDC_BASE_CATEGORY_CACHE_KEY}_${currentCategory}`);    
    
    if (cachedData) {      
      setInteractiveElementsData(JSON.parse(cachedData));
      
      const cardsContainer = document.querySelector<HTMLElement>('.mnc-cards');
      cardsContainer?.classList.add('mnc-cards--from-cache');
      const handleChangeTabAnimation = cardsContainer?.animate(
        [
          { opacity: "0" }, 
          { opacity: "1" }
        ],
        { duration: 800, fill: "forwards" },
      );

      setLoading(false);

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

      <Card
        cardsData={dati}
        openModalImage={(modalImage) => setModalImage(modalImage)}
      />
      
      <CollectionNavbar 
        categories={categories}
        activeCategory={currentCategory}
        onSelectCategory={(selectedCategory) => onSetCategory(selectedCategory)}
      />

      <TotalPriceModal
        getTotalPrices={totalPrices}
      />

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
