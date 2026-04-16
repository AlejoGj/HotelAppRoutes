import React from 'react'
import Footer from '../Components/Footer'
import Menu from '../Components/Menu'
import Ours from '../Components/Ours'
import "./../assets/styles.css"

export default function OursPage() {
  return (
    <>
    <Menu />
        <div className="banner-page">
            <h1>OursPage</h1>
        </div>
    <Ours />
    <Footer />
    </>
  )
}
