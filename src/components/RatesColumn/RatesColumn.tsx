import React from 'react'
import Banner from '../Banner/Banner'

export default function RatesColumn() {
    const rates = [
        {title: 'USD MOEX', currentPrice: '63,52', changeRange: '+0,09'},
        {title: 'EUR MOEX', currentPrice: '70,85', changeRange: '+0,14'},
        {title: 'Нефть', currentPrice: '64,90', changeRange: '+1,63'},

    ]

    return (
        <div className="rates" style={styles.rates}>
            {rates.map((el, ind) => (
                <div key={ind}>
                    {el.title}: {el.currentPrice} <span style={styles.spanChangeRange}>{el.changeRange}</span>
                </div>
            ))} 
            ...
            <Banner type='square' />
        </div>
    )
}

const styles = {
    rates: {
        display: 'flex',
        gap: '1rem',
        position: 'relative'
    },
    spanChangeRange: {
        color: '#6e6e6e',
    }
}