import React from 'react'
import '../Pages/About'
import '../Pages/Contact'
import '../Pages/Product'
import {BrowserRouter , Routes,Route } from 'react-router'
const Routing = () => {
  return (
   <BrowserRouter>
     <Routes>
   
        <Route path = '/about' element = {<About/>}/>
        <Route path = '/product' element = {<Product/>}/>
        <Route path = '/contact' element = {<Contact/>}/>
     </Routes>
   </BrowserRouter>
  )
}

export default Routing