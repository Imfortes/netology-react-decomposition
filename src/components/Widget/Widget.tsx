import React, { FunctionComponent } from 'react'

type WidgetType = 'weather' | 'map' | 'podcast' | 'popular' | 'tv'

interface WidgetProps {
    type: WidgetType
    title: string
    mainLink?: string
    links: string[]
}

const Widget: FunctionComponent<WidgetProps> = ({ type, title, mainLink, links }) => {

    const renderContent = () => {
        switch (type) {
            case 'weather':
                return <p>🌤 +8°C, Франкфурт</p>

            case 'map':
                return (
                    <a href={mainLink}>Расписания</a>
                )

            case 'podcast':
                return (
                    <ul>
                        {links.map((item, i) => (
                            <li key={i}>🎧 {item}</li>
                        ))}
                    </ul>
                )

            case 'popular':
                return (
                    <ul>
                        {links.map((item, i) => (
                            <li key={i}>🔥 {item}</li>
                        ))}
                    </ul>
                )

            case 'tv':
                return (
                    <ul>
                        {links.map((item, i) => (
                            <li key={i}>📺 {item}</li>
                        ))}
                    </ul>
                )

            default:
                return null
        }
    }

    return (
        <div style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
            <h3>{title}</h3>
            {renderContent()}
        </div>
    )
}

export default Widget