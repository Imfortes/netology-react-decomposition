import React from 'react'
import Banner from '../Banner/Banner'

export default function SearchPanel() {
    return (
        <div>
            <form style={styles.searchPanelWrapper}>
                Яндекс

                <div className="form-group" style={styles.formInput}>
                    <input type="text" id="search-panel" placeholder="Искать" style={styles.input} />
                    <label htmlFor="search-panel">Например лепешки с медом</label>
                </div>

                <button type="submit">
                    Найти
                </button>

            

            </form>
            
            <Banner type='perimeter' />
        </div>
    )
}

const styles = {
    searchPanelWrapper: {
        display: 'flex',
        gap: '1rem',
    },

    formInput: {
        display: 'flex',
        flexDirection: 'column'
    },

    input: {
        minWidth: '500px'
    }
}