import React from 'react'
import Header from './Components/Header/Header'
import Card from "./Components/Card/Card"
import Nav from './Components/Nav/Nav'
import Hero from './Components/Hero/Hero'
import Product from './Components/Product/Product'
import About from './Components/About/About'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import "./App.css"
function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Product/> 
      <Header/>
      <About/>
      <Contact/>
      <Footer/>
      {/* <Card/> */}
    </>
  )
}

export default App
