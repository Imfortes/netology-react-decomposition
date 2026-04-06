import Widget from '../Widget/Widget'

const widgets = [
    {
        type: 'weather',
        title: 'Погода',
        links: []
    },
    {
        type: 'map',
        title: 'Карта Германии',
        mainLink: '#',
        links: []
    },
    {
        type: 'podcast',
        title: 'Эфир',
        links: [
            'Europa Plus',
            'NRJ Germany',
            'Radio Frankfurt'
        ]
    },
    {
        type: 'popular',
        title: 'Посещаемое',
        links: [
            'Новости',
            'Погода',
            'Карты'
        ]
    },
    {
        type: 'tv',
        title: 'Телепрограмма',
        links: [
            '18:00 Новости | ARD',
            '19:00 Фильм | ZDF',
            '20:00 Шоу | RTL'
        ]
    }
  ]

export default function WidgetsGrid() {
    return (
        <div
            style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '16px',
                marginTop: '1rem'
            }}
        >
            {widgets.map((widget, index) => (
                <Widget key={index} {...widget} />
            ))}
        </div>
    )
}