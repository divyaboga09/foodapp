import React from 'react';
import Veg from './Veg';
import NonVeg from './NonVeg';
import Dessert from './Dessert';
import Drinks from './Drinks';
import Home from './Home';
import Cart from './Cart';
import AboutUs from './AboutUs';
import Register from './Register';
import Login from './Login';
import MyOrders from './MyOrders';
import { BrowserRouter, Link, Route,  Routes,  Navigate} from 'react-router-dom';

import { useSelector } from 'react-redux';
import './App.css';

import {FaHome, FaShoppingCart,FaUtensils} from 'react-icons/fa';

import { GiBroccoli, GiCakeSlice, GiShrimp} from 'react-icons/gi';

import { LuCupSoda } from 'react-icons/lu';

//main app component
function App() {
  //getting cart items from redux global state
  let cartItems = useSelector(globalState => globalState.cart);
  //getting logged in user details from local storage
  let user = JSON.parse(localStorage.getItem("loggedInUser"));
  //function handle logout logic
  let logoutLogics = () => {
    //remove loggin user details from local storage
    localStorage.removeItem("loggedInUser");
    //Refresh page
    window.location.reload();
  };

  return (
    //BrowserRouter enables navugation between diff pages
    <BrowserRouter>

      <div className="app-container">

        <header className="app-header">

          <h1 className="main-title">
            <FaUtensils /> FoodMasti
          </h1>

          <nav className="navbar">

            <Link to="/home" className="nav-card">
              <FaHome /> Home
            </Link>

            <Link to="/veg" className="nav-card">
              <GiBroccoli /> Veg
            </Link>

            <Link to="/nonveg" className="nav-card">
              <GiShrimp /> NonVeg
            </Link>

            <Link to="/dessert" className="nav-card">
              <GiCakeSlice /> Dessert
            </Link>

            <Link to="/drinks" className="nav-card">
              <LuCupSoda /> Drinks
            </Link>

            <Link to="/aboutus" className="nav-card">
              About Us
            </Link>

            <Link to="/cart" className="nav-card">
              <FaShoppingCart /> Cart ({cartItems.length})
            </Link>

            {/*<Link to="/register" className="nav-card">
              Register
            </Link>*/}

            {user ? (
              <>
              <span className="welcome-text">
                 Welcome {user.email.substring(0, user.email.indexOf("@"))}
                  </span>
                   <button className="logout-btn" onClick={logoutLogics}>
                      Logout
                       </button>
                       </>
            ) : (
              <Link to="/login" className="nav-card">
                Login
              </Link>
            )}

          </nav>

        </header>

        <div className="page-content">

          <Routes>

            <Route path="/" element={<Navigate to="/home" />} />
            <Route path="/home" element={<Home />} />
            <Route path="/veg" element={<Veg />} />
            <Route path="/nonveg" element={<NonVeg />} />
            <Route path="/dessert" element={<Dessert />} />
            <Route path="/drinks" element={<Drinks />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/aboutus" element={<AboutUs />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/myorders" element={<MyOrders/>} />

          </Routes>

        </div>

      </div>
    </BrowserRouter>
  );
}
//exporting app component so it can be used in other files
export default App;
