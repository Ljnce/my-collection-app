import React, {useState} from 'react';
import './Index.css';
import blackLogoMnc from '../../assets/mnc-logo.png';
import whiteLogoMnc from '../../assets/mnc-logo-white.png';
import ItemForm from './ItemForm/ItemForm';

type IndexProps = {
  categories: any[];
  onSelectCategory: (category: string | null) => void; 
};

const lightColorScheme = window?.matchMedia('(prefers-color-scheme: light)');

export default function App({
    categories,
    onSelectCategory
  }:IndexProps){

  const [itemForm, setItemForm] = useState<boolean>(false);

  if (itemForm) {
    return (
      <ItemForm 
        onBackAtHome={() => setItemForm(false)}
      />
    )
  }

  return (
    <>
      <div className="mnc-categories">
        <div className="mnc-categories__item-form">
          <button className='mnc-button' 
            onClick={() => setItemForm(true)}>
            <span>OPEN</span>
          </button>
        </div>

        <div className="mnc-categories__list">
          {categories.map((category, index) => (
            <div 
              key={index}
              className="mnc-categories__list-button"
            >
              <button className='mnc-button' onClick={() => onSelectCategory(category.name)}>{category.name}
                <span>(+{category.count})</span>
              </button>
            </div>
          ))}
        </div>
        <div className="mnc-categories__logo">
          <img src={lightColorScheme?.matches ? blackLogoMnc : whiteLogoMnc} 
            alt="mnc-logo"
          />
        </div>
      </div>
    </>
  );
}