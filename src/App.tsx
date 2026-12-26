import React, { useEffect, useState } from 'react';
import './App.css'
import Index from './components/Index/Index'
import CollectionPage from './CollectionPage';
import Loader from './components/Loader/Loader';

type Categories = any[];

const API_TOKEN = import.meta.env.VITE_API_TOKEN;
const GOOGLE_SCRIPT_URL = import.meta.env.VITE_SCRIPT_URL;

const lightColorScheme = window?.matchMedia('(prefers-color-scheme: light)');

export default function App() {
  // Se è null mostri la Home, se ha un valore (es. "carte") mostri la pagina della collezione
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [categories, setCategories] = useState<Categories>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [errore, setErrore] = useState<string | null>(null);

  useEffect(() => {
    async function getCategories() {
      try {
        const response = await fetch(`${GOOGLE_SCRIPT_URL}?token=${encodeURIComponent(API_TOKEN)}&action=categories`); //no store for prevent file update cache
        if (!response.ok) throw new Error("Errore di rete");

        const categories = (await response.json()) as Categories[];

        const uniqueCategories = categories.reduce((acc, category) => {
          const key = category;
          acc[key] = (acc[key] || 0) + 1;
          return acc;
        }, {})
        
        const cleanedUniqueCategories = Object.entries(uniqueCategories).map(([name, count]) => ({
          name,
          count,
        }));
        
        setCategories(cleanedUniqueCategories);
        
      } catch (err) {
        setErrore("Impossibile caricare i dati.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    getCategories();
  }, []);


  if (loading) {
    return (
      <Loader/> 
    )
  }
  
  if (errore) return <p>{errore}</p>;

  if (selectedCategory) {
    return (
      <CollectionPage
        categories={categories}
        currentCategory={selectedCategory} 
        onBack={() => setSelectedCategory(null)}
        onSetCategory={(category) => setSelectedCategory(category)}
      />
    );
  }

  return (
    <Index
      categories={categories}
      onSelectCategory={(category) => setSelectedCategory(category)}
    />
  );
}