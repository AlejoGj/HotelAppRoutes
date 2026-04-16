import React from 'react'
import Footer from '../Components/Footer'
import Menu from '../Components/Menu'
import Contact from '../Components/Contact'
import "./../assets/styles.css"

export default function ContactPage() {
  return (
    <>
    <Menu />
        <div className="banner-page">
            <h1>ContactPage</h1>
        </div>
    <Contact />
    <Footer />
    </>
  )
}
