import React from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Home from './Component/Home'
import Navbar from './Component/Navbar'
// import StoreLocator from '../../ck/src/Component/StoreLocator'
import Storelocator from './Component/Storelocator'
// import Franchiseenquiry from '../../ck/src/Component/Franchiseenquiry'
import Franchiseenquiry from './Component/Franchiseenquiry'
// import Products from '../../ck/src/Component/Products'
import Products from './Component/Products'

// import Customecake from '../../ck/src/Component/Customecake'

import Customecake from './Component/Customcake'

// import Ourstory from '../../ck/src/Component/Ourstory';

import Ourstory from './Component/Ourstory'
import Login from './Component/Login'


function App() {
  return (
    <div>

      <BrowserRouter>

      <Navbar/>

      <Routes>
        <Route path='/' element = {<Home/>}></Route>
        <Route path='/Storelocator' element = {<Storelocator/>}></Route>
        <Route path='/Franchiseenquiry' element = {<Franchiseenquiry/>}></Route>
        <Route path='/Products' element = {<Products/>}></Route>
        <Route path='/Ourstory' element = {<Ourstory/>}></Route>
        <Route path='/Customcake' element = {<Customecake/>}></Route>
        <Route path='/Login' element = {<Login/>}></Route>
      </Routes>
    </BrowserRouter>


    </div>
  )
}

export default App