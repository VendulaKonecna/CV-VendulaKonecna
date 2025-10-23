import { useState } from 'react'

import './App.css'
import './index.css'
import Header from './components/Header'
import CvSection from './components/CvSection'
import Footer from './components/Footer'


function App() {
  return (
    <main className='cv'>
      <Header name="Vendula Konečná" contacts="📧 vendakonecna@gmail.com | ☎️ +420 777 888 999 | 🌐 www.vendulakonecna.cz" />
      <CvSection />
      <Footer />
    </main>
  )
}

export default App
