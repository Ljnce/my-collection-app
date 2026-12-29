import React, {} from 'react';
import './OnFireCollection.css';

type OnFireCollectionProps = {
    openModal: () => void;
};

export default function OnFireCollection({
    openModal
    }:OnFireCollectionProps) {

    return (
        <>
            <div className="mnc-hype-elements"
                onClick={openModal}
            >
                <svg xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 0 24 24"
                    width="36" 
                    height="36" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2"
                >
                    <path d="M12 22c4.2 0 7-2.9 7-7 0-4.2-3.4-6.6-4.5-9.5-.8 1.5-2.1 2.5-3.2 2.9.6-2.4-.2-4.8-1.8-6.4-.3 3.2-2.2 5.4-3.6 7.5C4.8 11.2 4 13.1 4 15c0 4.1 3.4 7 8 7z" />
                </svg>
            </div>
        </>
    );
}
