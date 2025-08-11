import React from 'react'
import LoginPage from './components/LoginPage'
// import Header from './components/Header'
import { BrowserRouter , Routes , Route } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './components/Home'
import PageNotFound from './components/PageNotFound'
import Cart from './components/Cart'
import PaymentSuccessful from './components/PaymentSuccessful'

import FooterMobile from './components/FooterMobile'
import CartMobile from './components/CartMobile'
function App() {
  return (

    <div>
      <BrowserRouter>
      
      <Routes>
          <Route path='/home' element={
              <ProtectedRoute>
              <Home/>
          </ProtectedRoute>}/>
          <Route path="cart" element={<Cart/>}/>
          <Route path='/' element={<LoginPage/>}/>
          <Route path='*' element={<PageNotFound/>}/>
          <Route path='/payment' element={<PaymentSuccessful/>}/>
          <Route path='/foot' element={<FooterMobile/>}/>
          
        </Routes>
      </BrowserRouter>
      
    </div>
  )
}

export default App
