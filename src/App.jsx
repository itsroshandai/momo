import React from 'react'
import { Route, Routes } from 'react-router'
import Service from './pages/Service'
import AllergyAdvice from './pages/AllergyAdvice'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Menu from './pages/Menu'
import NotFound from './pages/NotFound'
import Navbar from './components/Navbar'

function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/menu' element={<Menu />} />
        <Route path='/allergyadvice' element={<AllergyAdvice />} />
        <Route path='/service' element={<Service />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </div>
  )
}
export default App