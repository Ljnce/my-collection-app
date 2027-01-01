import React, {} from 'react';
import './ItemForm.css';

type ItemFormProps = {
  onBackAtHome: () => void; 
};

export default function ItemForm({ 
  onBackAtHome,
  }: ItemFormProps) {

  const GOOGLE_SCRIPT_URL = import.meta.env.VITE_SCRIPT_URL;
  const MNERDC_BASE_CATEGORIES_CACHE_KEY = 'mnerdc_categories_cache';
  const MNERDC_BASE_CATEGORY_CACHE_KEY = 'mnerdc_categories_cache';

  async function aggiungiRiga(dati) {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      // Usiamo text/plain per evitare il blocco CORS del browser
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(dati),
    });
  
    if (!response.ok) {
      throw new Error("Errore di connessione con Google");
    }
  
    const result = await response.json();
  
    if (result.status !== "success") {
      throw new Error(result.message || "Errore durante il salvataggio");
    }
    
    const currentCategory = dati.category;
    localStorage.removeItem(`${MNERDC_BASE_CATEGORIES_CACHE_KEY}`)
    localStorage.removeItem(`${MNERDC_BASE_CATEGORY_CACHE_KEY}_${currentCategory}`);    
    return result; // Restituisce { status: "success", id: "..." }
  }

  const handleSubmit = async (e) => {
    e.preventDefault(); // Evita che la pagina si ricarichi

    const formData = new FormData(e.currentTarget);
    const payload = {
      ...Object.fromEntries(formData.entries()),
      comingSoon: formData.has("comingSoon"),
      starred: formData.has("starred"),
    };

    await aggiungiRiga(payload); // Qui parte la POST verso Google    
    e.target.reset();     // Pulisce il form dopo l'invio
  }

  return (
    <>
      <div className='mnc-item-form'>
        <button className='mnc-button'
          onClick={onBackAtHome}
        >
          BACK AT HOME
        </button>
        <form id="collection-form"
          onSubmit={handleSubmit}
        >
          {/* 1. id */}
          <input type="hidden" name="id" />

          {/* 2. category */}
          <div>
            <label htmlFor="category">Categoria *</label>
            <select id="category" name="category" required defaultValue="">
              <option value="" disabled>
                Seleziona una categoria...
              </option>
              <option value="Cards 🎴">Cards 🎴</option>
              <option value="Videogame 🎮">Videogame 🎮</option>
              <option value="Manga 📖">Manga 📖</option>
            </select>
          </div>

          {/* 3. serie */}
          <div>
            <label htmlFor="serie">Serie</label>
            <input type="text" id="serie" name="serie" />
          </div>

          {/* 4. title */}
          <div>
            <label htmlFor="title">Titolo *</label>
            <input type="text" id="title" name="title" required />
          </div>

          {/* 5. release */}
          <div>
            <label htmlFor="release">Uscita / Anno (Release)</label>
            <input type="text" id="release" name="release" placeholder="es. 2024 o 2024-05-10" />
          </div>

          {/* 6. lang */}
          <div>
            <label htmlFor="lang">Lingua</label>
            <input type="text" id="lang" name="lang" placeholder="es. ITA, ENG, JPN" />
          </div>

          {/* 7. tag */}
          <div>
            <label htmlFor="tag">Tag</label>
            <input type="text" id="tag" name="tag" placeholder="es. raro, prima edizione" />
          </div>

          {/* 8. description */}
          <div>
            <label htmlFor="description">Descrizione</label>
            <textarea id="description" name="description" rows={4}></textarea>
          </div>

          {/* 9. paid */}
          <div>
            <label htmlFor="paid">Prezzo pagato</label>
            <input type="text" id="paid" name="paid" placeholder="es. 25.00" />
          </div>

          {/* 10. value */}
          <div>
            <label htmlFor="value">Valore attuale</label>
            <input type="text" id="value" name="value" placeholder="es. 40.00" />
          </div>

          {/* 11. condition */}
          <div>
            <label htmlFor="condition">Condizione</label>
            <input type="text" id="condition" name="condition" placeholder="es. Mint, Near Mint, Usato" />
          </div>

          {/* 12. grade */}
          <div>
            <label htmlFor="grade">Voto / Gradazione (Grade)</label>
            <input type="text" id="grade" name="grade" placeholder="es. PSA 10, 9.5" />
          </div>

          {/* 13. quantity */}
          <div>
            <label htmlFor="quantity">Quantità</label>
            <input type="number" id="quantity" name="quantity" min="0" defaultValue={1} />
          </div>

          {/* 14. imageId */}
          <div>
            <label htmlFor="imageId">Image ID</label>
            <input type="text" id="imageId" name="imageId" />
          </div>

          {/* 15. starred */}
          <div>
            <label>
              <input type="checkbox" id="starred" name="starred" />
              Preferito (Starred)
            </label>
          </div>

          {/* 16. comingSoon */}
          <div>
            <label>
              <input type="checkbox" id="comingSoon" name="comingSoon" />
              Coming Soon
            </label>
          </div>

          <button type="submit">Salva elemento</button>
        </form>
      </div>
    </>
  );
}
