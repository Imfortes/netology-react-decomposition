import React from 'react'

export default function NewsItem({ el }) {
    return (
        <div>
            <a href="#" key={el.id} style={styles.newsItem}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.9996 4C13.53 4 14.0387 4.21071 14.4138 4.58579C14.7888 4.96086 14.9996 5.46957 14.9996 6V10.5C14.9996 11.163 14.7362 11.7989 14.2673 12.2678C13.7985 12.7366 13.1626 13 12.4996 13L12.4766 4H12.9996Z" fill="url(#paint0_radial_6362_5305)"/>
                    <path d="M1 4C1 3.46957 1.21071 2.96086 1.58579 2.58579C1.96086 2.21071 2.46957 2 3 2H11C11.5304 2 12.0391 2.21071 12.4142 2.58579C12.7893 2.96086 13 3.46957 13 4V12.95C12.838 12.9833 12.6713 13 12.5 13H3.5C2.83696 13 2.20107 12.7366 1.73223 12.2678C1.26339 11.7989 1 11.163 1 10.5V4Z" fill="url(#paint1_linear_6362_5305)"/>
                    <path d="M1 4C1 3.46957 1.21071 2.96086 1.58579 2.58579C1.96086 2.21071 2.46957 2 3 2H11C11.5304 2 12.0391 2.21071 12.4142 2.58579C12.7893 2.96086 13 3.46957 13 4V12.95C12.838 12.9833 12.6713 13 12.5 13H3.5C2.83696 13 2.20107 12.7366 1.73223 12.2678C1.26339 11.7989 1 11.163 1 10.5V4Z" fill="url(#paint2_linear_6362_5305)"/>
                    <path d="M1 4C1 3.46957 1.21071 2.96086 1.58579 2.58579C1.96086 2.21071 2.46957 2 3 2H11C11.5304 2 12.0391 2.21071 12.4142 2.58579C12.7893 2.96086 13 3.46957 13 4V12.95C12.838 12.9833 12.6713 13 12.5 13H3.5C2.83696 13 2.20107 12.7366 1.73223 12.2678C1.26339 11.7989 1 11.163 1 10.5V4Z" fill="url(#paint3_linear_6362_5305)"/>
                    <path d="M3.5 7C3.36739 7 3.24021 7.05268 3.14645 7.14645C3.05268 7.24021 3 7.36739 3 7.5V9.5C3 9.63261 3.05268 9.75979 3.14645 9.85355C3.24021 9.94732 3.36739 10 3.5 10H5.5C5.63261 10 5.75979 9.94732 5.85355 9.85355C5.94732 9.75979 6 9.63261 6 9.5V7.5C6 7.36739 5.94732 7.24021 5.85355 7.14645C5.75979 7.05268 5.63261 7 5.5 7H3.5Z" fill="url(#paint4_linear_6362_5305)"/>
                    <path d="M3.5 5C3.36739 5 3.24021 5.05268 3.14645 5.14645C3.05268 5.24021 3 5.36739 3 5.5C3 5.63261 3.05268 5.75979 3.14645 5.85355C3.24021 5.94732 3.36739 6 3.5 6H10.5C10.6326 6 10.7598 5.94732 10.8536 5.85355C10.9473 5.75979 11 5.63261 11 5.5C11 5.36739 10.9473 5.24021 10.8536 5.14645C10.7598 5.05268 10.6326 5 10.5 5H3.5ZM7.5 7C7.36739 7 7.24021 7.05268 7.14645 7.14645C7.05268 7.24021 7 7.36739 7 7.5C7 7.63261 7.05268 7.75979 7.14645 7.85355C7.24021 7.94732 7.36739 8 7.5 8H10.5C10.6326 8 10.7598 7.94732 10.8536 7.85355C10.9473 7.75979 11 7.63261 11 7.5C11 7.36739 10.9473 7.24021 10.8536 7.14645C10.7598 7.05268 10.6326 7 10.5 7H7.5ZM7.5 9C7.36739 9 7.24021 9.05268 7.14645 9.14645C7.05268 9.24021 7 9.36739 7 9.5C7 9.63261 7.05268 9.75979 7.14645 9.85355C7.24021 9.94732 7.36739 10 7.5 10H10.5C10.6326 10 10.7598 9.94732 10.8536 9.85355C10.9473 9.75979 11 9.63261 11 9.5C11 9.36739 10.9473 9.24021 10.8536 9.14645C10.7598 9.05268 10.6326 9 10.5 9H7.5Z" fill="url(#paint5_linear_6362_5305)"/>
                    <defs>
                    <radialGradient id="paint0_radial_6362_5305" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(16.5134 5.34919) rotate(129.203) scale(6.38779 9.53604)">
                    <stop stop-color="#068BEB"/>
                    <stop offset="0.617" stop-color="#0056CF"/>
                    <stop offset="0.974" stop-color="#0027A7"/>
                    </radialGradient>
                    <linearGradient id="paint1_linear_6362_5305" x1="4.429" y1="0.308" x2="13.346" y2="12.311" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#3BD5FF"/>
                    <stop offset="1" stop-color="#367AF2"/>
                    </linearGradient>
                    <linearGradient id="paint2_linear_6362_5305" x1="7.857" y1="10.885" x2="7.857" y2="13" gradientUnits="userSpaceOnUse">
                    <stop offset="0.181" stop-color="#2764E7" stop-opacity="0"/>
                    <stop offset="1" stop-color="#2764E7"/>
                    </linearGradient>
                    <linearGradient id="paint3_linear_6362_5305" x1="7.429" y1="5.385" x2="11.535" y2="16.126" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#DCF8FF" stop-opacity="0"/>
                    <stop offset="1" stop-color="#FF6CE8" stop-opacity="0.7"/>
                    </linearGradient>
                    <linearGradient id="paint4_linear_6362_5305" x1="3.286" y1="6.853" x2="4.787" y2="9.857" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#DEFCFF"/>
                    <stop offset="1" stop-color="#9FF0F9"/>
                    </linearGradient>
                    <linearGradient id="paint5_linear_6362_5305" x1="3.7" y1="5.088" x2="4.227" y2="10.525" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#FDFDFD"/>
                    <stop offset="1" stop-color="#CCEAFF"/>
                    </linearGradient>
                    </defs>
                </svg>

                <span>
                {el.title}
                </span>
            </a>
        </div>
    )
}

const styles = {
    newsItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
    }
}