import React, { useEffect, useState } from 'react';
import './App.css'
import Index from './components/Index/Index'
import CollectionPage from './CollectionPage';
import Loader from './components/Loader/Loader';
import Login from './components/Login/Login'

type Categories = any[];

const GOOGLE_SCRIPT_URL = import.meta.env.VITE_SCRIPT_URL;

const lightColorScheme = window?.matchMedia('(prefers-color-scheme: light)');

export default function App() {
  const [apiToken, setApiToken] = useState(() => localStorage.getItem('my_api_token') || '');
  // Se è null mostri la Home, se ha un valore (es. "carte") mostri la pagina della collezione
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [categories, setCategories] = useState<Categories>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Funzione di logout passabile anche ad altri componenti (es. Header/Navbar)
  const handleLogout = () => {
    localStorage.removeItem('my_api_token');
    setApiToken('');
    setCategories([]);
  };

  useEffect(() => {
    if (!apiToken) return;
    console.log(apiToken);
    
    
    async function getCategories() {
      try {
        const response = await fetch(`${GOOGLE_SCRIPT_URL}?token=${encodeURIComponent(apiToken)}&action=categories`); //no store for prevent file update cache
        if (!response.ok) throw new Error("Errore di rete");

        const categories = (await response.json()) as Categories[];
        console.log(categories);
        

        if (categories.error) {
          setError('Token non valido o scaduto');
          handleLogout(); // Svuota il token errato e rimostra il Login
          return;
        }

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
        setError('');
        
      } catch (err) {
        setError("Impossibile caricare i dati.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    getCategories();
  }, [apiToken]);

  // 4. Se sul telefono non c'è il token, mostra la schermata di login
  if (!apiToken) {
    return (
      <Login 
        onSetApiToken={(apiToken) => setApiToken(apiToken)}
        handleError={error}
      />
    );
  }
  
  if (loading) {
    return (
      <Loader/> 
    )
  }
  
  // if (error) return <p>{error}</p>;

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