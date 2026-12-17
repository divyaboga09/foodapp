
import React from 'react';
import './Drinks.css';
import { addToCart } from './CartSlice';
import { useDispatch } from 'react-redux';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const drinkItems = [
  { id: 1, name: 'Cold Coffee', price: 120, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500' },
  { id: 2, name: 'Chocolate Milkshake', price: 150, image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500' },
  { id: 3, name: 'Strawberry Milkshake', price: 140, image: 'https://images.unsplash.com/photo-1553787499-6f9133860278?w=500' },
  { id: 4, name: 'Oreo Milkshake', price: 160, image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500' },
  { id: 5, name: 'Mango Juice', price: 90, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500' },
  { id: 6, name: 'Orange Juice', price: 80, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500' },
  { id: 7, name: 'Watermelon Juice', price: 85, image: 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=500' },
  { id: 8, name: 'Pineapple Juice', price: 95, image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=500' },
  { id: 9, name: 'Fresh Lime Soda', price: 60, image: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=500' },
  { id: 10, name: 'Lemon Iced Tea', price: 75, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500' },
  { id: 11, name: 'Green Tea', price: 50, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500' },
  { id: 12, name: 'Masala Chai', price: 30, image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=500' },
  { id: 13, name: 'Cappuccino', price: 110, image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=500' },
  { id: 14, name: 'Vanilla Milkshake', price: 130, image: 'https://images.unsplash.com/photo-1579954115563-e72bf1381629?w=500' },
  { id: 15, name: 'Blue Lagoon', price: 120, image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=500' },
  { id: 16, name: 'Rose Milk', price: 70, image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500' },
  { id: 17, name: 'Badam Milk', price: 80, image: 'https://images.unsplash.com/photo-1571167765157-1a7c8e7a9f2c?w=500' },
  { id: 18, name: 'Coconut Water', price: 50, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500' },
  { id: 19, name: 'Pomegranate Juice', price: 110, image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=500' },
  { id: 20, name: 'Banana Smoothie', price: 100, image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=500' }
];

function Drinks() {
  const dispatch = useDispatch();

  return (
    <>
      <div className="drinks-page">
        <div className="drinks-container">
          <div className="drinks-grid">
            {drinkItems.map((item) => (
              <div className="drinks-card" key={item.id}>

                <img src={item.image} alt={item.name} />

                <div className="drinks-card-content">
                  <h2>{item.name}</h2>

                  <div className="drinks-details">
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

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default Drinks;
