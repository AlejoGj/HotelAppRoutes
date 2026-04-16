import React from 'react'
import Menu from "../Components/Menu"
import About from "../Components/About"
import Rooms from "../Components/Rooms"
import Banner from "../Components/Banner"
import Ours from "../Components/Ours"
import Contact from "../Components/Contact"
import Footer from "../Components/Footer"
import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <>
      <Menu />
      <Banner />
      <div className="w3-content" style={{"maxWidth":"1532px"}}>
        <Rooms />
        <div style={{"textAlign": "center", "margin":"20px 0"}}>
            {/* Boton ver mas */}
            <Link className='w3-button w3-black' to="/Rooms"> Ver Más Habitaciones</Link>

        </div>
        <About />
        <Ours />
        <Contact />
      </div>
      <Footer />
    </>
  )
}
