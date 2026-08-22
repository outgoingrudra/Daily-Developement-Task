import React from 'react'
import Header from './components/Header'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Project from './pages/Project'
import Certificates from './pages/Certificates'
import Contact from './pages/Contact'
import About from './pages/About'
export default function App() {
  return (
    <div>
      <Header/>
      <Routes>
           <Route path='/' element={<Home/>}/>
           <Route path='/about' element={<About/>}/>
           <Route path='/projects' element={<Project/>}/>
           <Route path='/certificates' element={<Certificates/>}/>
           <Route path='/contact' element={<Contact/>}/>
      </Routes>


    </div>
  )
}
