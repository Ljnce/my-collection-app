import React, { useEffect, useState } from 'react';
import './App.css'
import CollectionPage from './CollectionPage';
import blackLogoMnc from './assets/mnc-logo.png';
import whiteLogoMnc from './assets/mnc-logo-white.png';

type Categories = string[];

const API_TOKEN = import.meta.env.VITE_API_TOKEN;
const GOOGLE_SCRIPT_URL = import.meta.env.VITE_SCRIPT_URL;

const lightColorScheme = window?.matchMedia('(prefers-color-scheme: light)');
console.log(lightColorScheme);


export default function App() {
  // Se è null mostri la Home, se ha un valore (es. "carte") mostri la pagina della collezione
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [categories, setCategories] = useState<Categories[]>([]);
  const [caricamento, setCaricamento] = useState<boolean>(true);
  const [errore, setErrore] = useState<string | null>(null);

  useEffect(() => {
    async function getCategories() {
      try {
        const response = await fetch(`${GOOGLE_SCRIPT_URL}?token=${encodeURIComponent(API_TOKEN)}&action=categories`); //no store for prevent file update cache
        if (!response.ok) throw new Error("Errore di rete");

        const categories = (await response.json()) as Categories[];
        setCategories(categories)
      } catch (err) {
        setErrore("Impossibile caricare i dati.");
        console.error(err);
      } finally {
        setCaricamento(false);
      }
    }

    getCategories();
  }, []);


  if (caricamento) return <p>Caricamento in corso...</p>;
  if (errore) return <p>{errore}</p>;

  if (selectedCategory) {
    return (
      <CollectionPage 
        category={selectedCategory} 
        onBack={() => setSelectedCategory(null)} 
      />
    );
  }

  return (
    <>
      <div className="mya-categories">
        <div className="mya-categories__list">
          {categories.map((category, index) => (
            <div key={index}>
              <button onClick={() => setSelectedCategory(category)}>{category}</button>
            </div>
          ))}
        </div>
        <div className="mya-categories__logo">
          <img src={lightColorScheme?.matches ? blackLogoMnc : whiteLogoMnc} 
            alt="mnc-logo"
          />
        </div>
      </div>
    </>
  );
}