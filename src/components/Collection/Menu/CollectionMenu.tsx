import React, {} from 'react';
import './CollectionMenu.css';

type CategoryMenuProps = {
    activeCategory: string;
    goBack: () => void;
};

export default function CollectionMenu({
    activeCategory,
    goBack
    }:CategoryMenuProps ) {

    const openTotalPrice = (e) => {
        const totalPricesContainer = document.querySelector('.mnc-total-prices') as HTMLElement | null;
        // const totalPricesContainer = document.querySelector<HTMLElement>('.mnc-total-prices'); alternativa
        totalPricesContainer?.classList.toggle('open');
    }

    return (
        <>
            <div className="mnc-menu">
                <div className='mnc-menu__left'>
                    <h1 className='mnc-menu__left-title'>{activeCategory}</h1>
                </div>
                <div className='mnc-menu__right'>
                    <button className="mnc-menu__right-total-price mnc-button" 
                        onClick={openTotalPrice}
                    > <span> My bank </span> </button>
                    <button className='mnc-button' onClick={goBack}>Home</button>
                </div>
            </div>
        </>
    );
}
