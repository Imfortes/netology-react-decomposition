import React from 'react'

export default function NewsTabs() {
    return (
        <div className="news-header" style={styles.dFlex}>
            <div className="tabs" style={styles.dFlex}>
                <a href="">Сейчас в СМИ</a>
                <a href="">в Германии</a>
                <a href="">Рекомендуем</a>
            </div>
            <div className="date">
            {new Date().toLocaleDateString('ru-RU', {
                weekday: 'short',
                day: 'numeric',
                month: 'short',
                year: 'numeric'
            })}
            </div>
        </div>
    )
}

const styles = {
    dFlex: {
        display: 'flex',
        gap: '0.5rem',
    }
}