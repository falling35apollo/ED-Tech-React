import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'


import Header from './header.jsx'
import Hero from './hero.jsx'
import WhoThisIsFor from './whoThisIsFor.jsx'
import Strategy from './stratergy.jsx'
import Solution from './solution.jsx'
import Credibility from './credibility.jsx'
import ProcessOverview from './ProcessOverview.jsx'
import Footer from './Footer.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header/>
    <Hero/> 
    <WhoThisIsFor/>
    <Strategy/> 
    <Solution/>
    <Credibility/>
    <ProcessOverview/>
    <Footer/>
  </StrictMode>
)
