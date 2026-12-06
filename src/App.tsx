import React, { useEffect, useState } from 'react';
import './App.css'
import CollectionPage from './CollectionPage';

type MyCollectionData = {
  category: string;
  condition: string;
  description: string;
  paid: string;
  photo: string;
  title: string;
  value: string;
};

type Categories = string[];

const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwU_lfk54pIioVUq0cqEIL150eGs1wHTAbXhoxHsH_-3cC10-x7uqO5IglwJ2-OK7MG/exec";

export default function App() {
  // Se è null mostri la Home, se ha un valore (es. "carte") mostri la pagina della collezione
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [categories, setCategories] = useState<Categories[]>([]);
  const [caricamento, setCaricamento] = useState<boolean>(true);
  const [errore, setErrore] = useState<string | null>(null);

  useEffect(() => {
    async function getCategories() {
      try {
        const response = await fetch(`${APPS_SCRIPT_URL}?action=categories`, { cache: 'no-store' }); //no store for prevent file update cache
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
