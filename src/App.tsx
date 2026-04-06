import { useState } from 'react'
import './App.css'
import Layout from './layouts/Layout'
import NewsContent from './components/NewsContent/NewsContent'
import RatesColumn from './components/RatesColumn/RatesColumn'
import Services from './components/Services/Services'
import SearchPanel from './components/SearchPanel/SearchPanel'

import WidgetsGrid from './components/WidgetsGrid/WidgetsGrid'



function App() {
  return (
    <Layout>
      <NewsContent />
      <RatesColumn />
      <Services />

      <SearchPanel />

      <WidgetsGrid />
      {/* <Widget type="tp" title="we" mainLink="#" links={[]} /> */}
    </Layout>
  )
}

export default App
