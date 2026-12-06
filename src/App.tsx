import React, { useEffect, useState } from 'react';
import './App.css'
import CollectionPage from './CollectionPage';

type Categories = string[];

const SCRIPT_URL = import.meta.env.VITE_SCRIPT_URL;
const API_TOKEN = import.meta.env.VITE_API_TOKEN;
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwy_aoEs_sUGgcbLiXg_7vcDth2oSDQQ3hERbVbsAz6DAKxFcam0omG6Z_RDtIqF0SX/exec";

export default function App() {
  // Se è null mostri la Home, se ha un valore (es. "carte") mostri la pagina della collezione
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [categories, setCategories] = useState<Categories[]>([]);
  const [caricamento, setCaricamento] = useState<boolean>(true);
  const [errore, setErrore] = useState<string | null>(null);

  useEffect(() => {
    async function getCategories() {
      try {
        const response = await fetch(`${APPS_SCRIPT_URL}?token=${encodeURIComponent(API_TOKEN)}&action=categories`); //no store for prevent file update cache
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
      <h1>Collection</h1>
      <div>
        {categories.map((category, index) => (
          <div key={index}>
            <button onClick={() => setSelectedCategory(category)}>{category}</button>
          </div>
        ))}
      </div>
    </>
  );
}
