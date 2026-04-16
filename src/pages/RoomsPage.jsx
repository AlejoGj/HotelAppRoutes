import React from 'react'
import Menu from '../Components/Menu'
import Rooms from '../Components/Rooms'
import Footer from '../Components/Footer'
import Forms from '../Components/Forms'
import "./../assets/styles.css"


export default function RoomsPage() {
  return (
    <>
    <Menu />
        <div className="banner-page banner-room">
            <h1>RoomsPage</h1>
            <Forms/>
        </div>
    <Rooms />
    <Footer />
    </>
  )
}
