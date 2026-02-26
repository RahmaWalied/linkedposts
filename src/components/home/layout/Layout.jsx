import React from 'react'
import { Outlet } from 'react-router-dom'
import MyNavbar from '../navbar/Navbar'
import Footer from '../footer/Footer'


export default function Layout() {
 
  return <>
  <MyNavbar/>
  <div className='container mx-auto p-5 max-w-6xl rounded-2xl'>

  <Outlet/>
  </div>
<Footer/>
  </>
}
