import React from 'react'

export default function Banner({ type }) {
    return (
        <div>
            {type === 'square' ?
            <div style={styles.square}>
                <div style={styles.squarePlaceholderImg}>
                    
                </div>

                <h3>Работа над ошибками</h3>
            </div>    
            :
            <div style={styles.perimeter}>banner</div>
        }
        </div>
    )
}


const styles = {
    square: {
        position: 'absolute',
        bottom: '1rem',
        right: '-15rem',
    },

    squarePlaceholderImg: {
        width: '150px',
        height: '150px',
        background: '#3e3e3e',
        borderRadius: '50%'
    },

    perimeter: {
        width: '100%',
        color: '#fff',
        background: '#3e3e3e',
        padding: '1.5rem',
        margin: '1rem 0'
    }
}