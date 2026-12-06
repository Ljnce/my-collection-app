import React, { useEffect, useState } from 'react';
import './CollectionPage.css'

type MyCollectionData = {
  category: string;
  condition: string;
  description: string;
  paid: string;
  photo: string;
  title: string;
  value: string;
};

// 1. Definisci i parametri (props) che il componente riceve
type CollezionePageProps = {
  category: string;
  onBack: () => void;
};

const API_TOKEN = import.meta.env.VITE_API_TOKEN;
const GOOGLE_SCRIPT_URL = import.meta.env.VITE_SCRIPT_URL;

export default function CollectionPage({ category, onBack }: CollezionePageProps) {
  const [dati, setDati] = useState<MyCollectionData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errore, setErrore] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);

    async function getCollectionByCategory() {
      try {
        const url = category 
        ? `${GOOGLE_SCRIPT_URL}?token=${encodeURIComponent(API_TOKEN)}&category=${encodeURIComponent(category)}` 
        : `${GOOGLE_SCRIPT_URL}?token=${encodeURIComponent(API_TOKEN)}`;    
    
        const response = await fetch(url);
        if (!response.ok) throw new Error("Errore nel recupero dei dati dal foglio");
    
        const data: MyCollectionData[] = await response.json();
        setDati(data);
        setLoading(false);
        return data;
      } catch (err) {
        setErrore("Impossibile caricare i dati.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    
    getCollectionByCategory();
  }, [category]); // Si riattiva in automatico se cambia la categoria

  if (loading) return <p>Caricamento in corso...</p>;
  if (errore) return <p>{errore}</p>;

  return (
    <>
      <button onClick={onBack}>← Torna alle categorie</button>
      <div className="mya-cards">
        {dati.map((item, index) => (
          <div key={index}
            className="mya-cards__card"
          >
            <div className="mya-cards__card-wrapper">
              {item.photo && <img src={item.photo} alt={item.title} />}
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <small>condition: {item.condition}</small>
              <p>paid:{item.paid}€</p>
              <p>value:{item.value}€</p>
              </div>
          </div>
        ))}
      </div>
    </>
  );
}
