import React from 'react'

export default function Services() {

    
    const services = [
        {title: 'Видео', link: '#'},
        {title: 'Картинки', link: '#'},
        {title: 'Новости', link: '#'},
        {title: 'Карты', link: '#'},
        {title: 'Маркет', link: '#'},
        {title: 'Переводчик', link: '#'},
        {title: 'Эфир', link: '#'},
        {title: 'еще', link: '#'},
    ]
    return (
        <div style={styles.services}>
            {
                services.map((el, idx) => (
                    <a href={el.link}>{el.title}</a>
                ))
            }
        </div>
    )
}


const styles = {
    services: {
        display: 'flex',
        gap: '1rem',
        margin: '1rem 0',
    }
}