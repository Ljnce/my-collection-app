import React, { useEffect, useState } from 'react';
import './CollectionPage.css'

type MyCollectionData = {
  category: string;
  condition: string;
  description: string;
  grade?: string;
  paid: string;
  photo: string;
  quantity: string;
  release: string;
  serie: string;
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
  const [totalPrices, setTotalPrices] =  useState<object>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [errore, setErrore] = useState<string | null>(null);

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
  
  const open = (e) => {
    const target = e.currentTarget;
    target.classList.toggle('open')
  }

  const showDescription = (e) => {
    const target = e.currentTarget;
    target.classList.toggle('open')
  }

  useEffect(() => {
    setLoading(true);

    const getTotalPrices = (data) => {                        
      return {
        paid: data.reduce((acc, dato) => acc + +dato.paid, 0),
        value: data.reduce((acc, dato) => acc + +dato.value, 0),
      }
    }

    async function getCollectionByCategory() {
      try {
        const url = category 
        ? `${GOOGLE_SCRIPT_URL}?token=${encodeURIComponent(API_TOKEN)}&category=${encodeURIComponent(category)}` 
        : `${GOOGLE_SCRIPT_URL}?token=${encodeURIComponent(API_TOKEN)}`;    
    
        const response = await fetch(url);
        if (!response.ok) throw new Error("Errore nel recupero dei dati dal foglio");
    
        const data: MyCollectionData[] = await response.json();
        setDati(data);
        setTotalPrices(getTotalPrices(data));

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
      <button onClick={onBack}>← Back to categories</button>
      <div className="mya-cards">
        {dati.map((item, index) => (
          <div key={index}
            onClick={showDescription}
            className="mya-cards__card"
            style={{"--card-index": index} as React.CSSProperties}
          >
            <div className="mya-cards__card-wrapper">
              <div className="mya-cards__card-inner">
                <div className="mya-cards__card-title">
                  <h2>{item.serie}</h2>
                  <h3>- {item.title} -</h3>
                </div>
                <div className="mya-cards__card-description">
                  {item.photo && <img src={item.photo} alt={item.title} />}
                  <small>Release date: {cleanDate(item.release)}</small>
                  <p>{item.description}</p>
                  <p><span>Paid:</span> {item.paid}€</p>
                  <p><span>Value:</span> {item.value}€</p>
                  <p><span>Condition:</span> {item.condition}</p>
                  <p><span>Quantity:</span> {item.quantity}</p>
                  {item.grade && <p><span>Grade:</span> {item.grade}</p>}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mya-total-prices" onClick={open}>
        <p><span className="mya-total-prices__paid">Total paid {totalPrices.paid} €</span></p>
        <p><span className="mya-total-prices__value">Total amount {totalPrices.value} €</span></p>
      </div>
    </>
  );
}
