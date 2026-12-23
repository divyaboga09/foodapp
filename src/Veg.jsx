
import React from 'react';
import './Veg.css';
import { useDispatch } from 'react-redux';
import { addToCart } from './CartSlice';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
//stores all veg details in an array
const vegItems = [
 { id: 1, name: 'Veg Biryani', price: 100, image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=500' },
  { id: 2, name: 'Paneer Butter Masala', price: 220, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500' },
  { id: 3, name: 'Masala Dosa', price: 90, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500' },
  { id: 4, name: 'Veg Fried Rice', price: 150, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500' },
  { id: 5, name: 'Paneer Tikka', price: 190, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500' },
  { id: 6, name: 'Chole Bhature', price: 130, image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500' },
  { id: 7, name: 'Veg Pizza', price: 250, image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=500' },
  { id: 8, name: 'Idli Sambar', price: 70, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500' },
 { id: 9, name: 'Aloo Paratha', price: 100, image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500' },
  { id: 10, name: 'Veg Noodles', price: 140, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500' },
  { id: 11, name: 'Palak Paneer', price: 200, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500' },
  { id: 12, name: 'Pav Bhaji', price: 110, image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500' },
  { id: 13, name: 'Mushroom Masala', price: 190, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500' },
  { id: 14, name: 'Veg Manchurian', price: 160, image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500' },
  { id: 15, name: 'Paneer Fried Rice', price: 180, image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500' },
  { id: 16, name: 'Hakka Noodles', price: 150, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500' },
  { id: 17, name: 'Veg Sandwich', price: 90, image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500' },
  { id: 18, name: 'Gobi Manchurian', price: 140, image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500' },
  { id: 19, name: 'Dal Tadka', price: 130, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500' },
  { id: 20, name: 'Veg Thali', price: 200, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500' }
];
//creates veg component
function Veg() {
  //creates dispatch func to send actions to redux store
  const dispatch = useDispatch();

  return (
    <>
      <div className="veg-container">

        <div className="veg-grid">
          {vegItems.map((item) => (
            <div className="veg-card" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="veg-card-content">
                <h2>{item.name}</h2>

                <div className="veg-details">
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
      {/* display toast msg at top right for 2 sec*/}
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}
//exports veg component so it can be used in other files
export default Veg;
