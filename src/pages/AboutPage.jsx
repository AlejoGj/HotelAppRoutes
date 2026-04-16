import React from 'react'
import Menu from '../Components/Menu'
import Footer from '../Components/Footer'
import About from '../Components/About'
import "./../assets/styles.css"

export default function AboutPage() {
  return (
    <>
    <Menu />
        <div className="banner-page">
            <h1>AboutPage</h1>
        </div>
    <About />
    <Footer />
    </>
  )
}
