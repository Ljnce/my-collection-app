import React, {} from 'react';
import './CollectionNavbar.css';

type CategoryNavbarProps = {
    categories: any[];
    activeCategory: string;
    onSelectCategory: (category: string) => void;
  };

export default function CollectionNavbar({
        categories,
        activeCategory,
        onSelectCategory
    }:CategoryNavbarProps) {

    return (
        <>
            <div className="mnc-categories-navbar">
                {categories.map((category, index) => (
                    <div key={index}>
                        <button 
                            onClick={() => onSelectCategory(category)}
                            className={activeCategory == category ? 'active-category' : ''}
                        >
                            {category}
                        </button>
                    </div>
                ))}
            </div>
        </>
    );
}
