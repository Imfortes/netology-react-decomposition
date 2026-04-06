import React, { useEffect, useState } from 'react'
import NewsItem from '../NewsItem/NewsItem'

export default function NewsLinks() {
    const [data, setData] = useState([])

    useEffect(() => {
        const data = fetch('https://jsonplaceholder.typicode.com/posts')
            .then(response => response.json())
            .then(json => setData(json))
            .catch(err => console.log(err))
    }, [])

    return (
        <ul style={styles.newsLinks}>
            {data.map(el => (
                el.id <= 5 ? <NewsItem el={el}/> : null
            ))}
        </ul>
    )
}

const styles = {
    newsLinks: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        padding: '-0.5rem',
        marginLeft: '-1rem',
    }
}
