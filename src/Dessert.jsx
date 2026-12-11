

import React from 'react';
import './Dessert.css';
import { addToCart } from './CartSlice';
import { useDispatch } from 'react-redux';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const dessertItems = [
  { id: 1, name: 'Chocolate Cake', price: 150, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500' },
  { id: 2, name: 'Black Forest Cake', price: 180, image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=500' },
  { id: 3, name: 'Strawberry Ice Cream', price: 100, image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500' },
  { id: 4, name: 'Chocolate Brownie', price: 120, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500' },
  { id: 5, name: 'Gulab Jamun', price: 80, image: 'https://images.unsplash.com/photo-1681476747916-8a8fc7e2001e?w=500' },
  { id: 6, name: 'Rasmalai', price: 100, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500' },
  { id: 7, name: 'Red Velvet Cake', price: 200, image: 'https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=500' },
  { id: 8, name: 'Vanilla Ice Cream', price: 90, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500' },
  { id: 9, name: 'Chocolate Donut', price: 70, image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500' },
  { id: 10, name: 'Cupcake', price: 80, image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500' },
  { id: 11, name: 'Cheesecake', price: 180, image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500' },
  { id: 12, name: 'Waffles', price: 140, image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500' },
  { id: 13, name: 'Chocolate Mousse', price: 130, image: 'https://images.unsplash.com/photo-1579954115563-e72bf1381629?w=500' },
  { id: 14, name: 'Fruit Custard', price: 90, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500' },
  { id: 15, name: 'Kaju Katli', price: 160, image: 'https://images.unsplash.com/photo-1699708263762-00ca477760bd?w=500' },
  { id: 16, name: 'Apple Pie', price: 150, image: 'https://images.unsplash.com/photo-1621743478914-cc8a86d7e7b5?w=500' },
  { id: 17, name: 'Pancakes', price: 130, image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500' },
  { id: 18, name: 'Falooda', price: 120, image: 'https://images.unsplash.com/photo-1557142046-c704a3adf364?w=500' },
  { id: 19, name: 'Tiramisu', price: 220, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500' },
  { id: 20, name: 'Rasgulla', price: 80, image: 'https://i1.zopping.com/zopsmart-media/30255/images/originals/20260422/76a77c2b-af86-4680-9c74-8f66cbf19873-ChatGPTImageApr222026010445PM.webp' }
];

function Dessert() {
  const dispatch = useDispatch();

  return (
    <>
      <div className="dessert-page">
        <div className="dessert-container">

          <div className="dessert-header">
            <span className="dessert-tag">SWEET MOMENTS</span>
            <h1>Delicious Desserts 🍰</h1>
            <p>
              Treat yourself to our delightful collection
              of delicious sweets and desserts.
            </p>
          </div>

          <div className="dessert-grid">
            {dessertItems.map((item) => (
              <div className="dessert-card" key={item.id}>

                <img src={item.image} alt={item.name} />

                <div className="dessert-card-content">
                  <h2>{item.name}</h2>

                  <div className="dessert-details">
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

export default Dessert;
