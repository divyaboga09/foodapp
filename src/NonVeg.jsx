
import React from 'react';
import './NonVeg.css';
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const nonVegItems = [
  { id: 1, name: 'Chicken Biryani', price: 220, image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500' },
  { id: 2, name: 'Chicken 65', price: 180, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500' },
  { id: 3, name: 'Butter Chicken', price: 250, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500' },
  { id: 4, name: 'Chicken Fried Rice', price: 190, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500' },
  { id: 5, name: 'Chicken Tikka', price: 210, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500' },
  { id: 6, name: 'Mutton Biryani', price: 280, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500' },
  { id: 7, name: 'Fish Fry', price: 200, image: 'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500' },
  { id: 8, name: 'Chicken Shawarma', price: 150, image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500' },
  { id: 9, name: 'Egg Biryani', price: 160, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500' },
  { id: 10, name: 'Chicken Noodles', price: 180, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500' },
  { id: 11, name: 'Tandoori Chicken', price: 260, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500' },
  { id: 12, name: 'Prawn Fry', price: 230, image: 'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=500' },
  { id: 13, name: 'Chicken Lollipop', price: 190, image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=500' },
  { id: 14, name: 'Mutton Curry', price: 270, image: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=500' },
  { id: 15, name: 'Fish Biryani', price: 240, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500' },
  { id: 16, name: 'Chicken Burger', price: 170, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500' },
  { id: 17, name: 'Egg Curry', price: 140, image: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=500' },
  { id: 18, name: 'Chicken Momos', price: 130, image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500' },
  { id: 19, name: 'Grilled Chicken', price: 250, image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=500' },
  { id: 20, name: 'Chicken Kebab', price: 200, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500' }
];

function NonVeg() {
  const dispatch = useDispatch();

  return (
    <>
      <div className="nonveg-page">
        <div className="nonveg-container">

          <div className="nonveg-header">
            <span className="nonveg-tag">DELICIOUS & FRESH</span>
            <h1>Non-Veg Specials 🍗</h1>
            <p>
              Enjoy our mouth-watering collection of delicious
              non-vegetarian dishes.
            </p>
          </div>

          <div className="nonveg-grid">
            {nonVegItems.map((item) => (
              <div className="nonveg-card" key={item.id}>

                <img src={item.image} alt={item.name} />

                <div className="nonveg-card-content">
                  <h2>{item.name}</h2>

                  <div className="nonveg-details">
                    <span>₹{item.price}</span>
                  </div>

                  <button
                    onClick={() => {
                      dispatch(addToCart(item));
                      toast.success(`${item.name} added to cart successfully!`);
                    }}
                  >
                    Add to Cart
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>

      <ToastContainer position="top-center" autoClose={3000} />
    </>
  );
}

export default NonVeg;

