import React, {} from 'react';
import './TotalPriceModal.css';

type TotalPriceModalProps = {
    getTotalPrices: object;
};

export default function TotalPriceModal({
        getTotalPrices
    }:TotalPriceModalProps) {

    return (
        <>
            <div className="mnc-total-prices">
                <div className="mnc-total-prices__inner">
                    <p><span className="mnc-total-prices__paid">Total paid: {getTotalPrices.paid} €</span></p>
                    <p><span className="mnc-total-prices__value">Total amount: {getTotalPrices.value} €</span></p>
                </div>
            </div>
        </>
    );
}
