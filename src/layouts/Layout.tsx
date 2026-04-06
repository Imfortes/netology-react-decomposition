import React from 'react'

interface LayoutProps {
    children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
    return (
        <div className="app">
            <header className="app-header">
                Header
            </header>

            <main className="app-content">
                {children}
            </main>

            <footer className="app-footer">
                Footer
            </footer>
        </div>
    )
}