
import React from 'react'
import Veg from './Veg'
import NonVeg from './NonVeg'
import Dessert from './Dessert'
import Home from './Home'
import Cart from './Cart'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { useSelector } from 'react-redux'
import './App.css'

function App() {
  let cartItems = useSelector(globalState => globalState.cart);

  return (
    <BrowserRouter>
      <div className="app-container">

        <h1 className="main-title">Food Menu</h1>

        <nav className="navbar">
          <Link to="/home" className="nav-card">
            🏠 Home
          </Link>

          <Link to="/veg" className="nav-card">
            🥗 Veg
          </Link>

          <Link to="/nonveg" className="nav-card">
            🍗 NonVeg
          </Link>

          <Link to="/dessert" className="nav-card">
            🍰 Dessert
          </Link>

          <Link to="/cart" className="nav-card">
            🛒 Cart ({cartItems.length})
          </Link>
        </nav>

        <div className="page-content">
          <Routes>
            <Route path="/home" element={<Home />} />
            <Route path="/veg" element={<Veg />} />
            <Route path="/nonveg" element={<NonVeg />} />
            <Route path="/dessert" element={<Dessert />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  )
}

export default App
