import { useState } from 'react'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import About from './components/About'



function App() {


  return (
    <div className='bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white"'>
      <Hero />
      <About />
      <Portfolio />
      <Contact />
      <Footer />

    </div>

  )
}

export default App
