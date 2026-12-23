
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import './Cart.css';
import { toast, ToastContainer } from "react-toastify";
import {  clearCart, decrementQuantity,  incrementQuantity, removeFromCart} from "./CartSlice";
import {QRCode} from "react-qr-code";
import emailjs from "@emailjs/browser";
//create cart components
function Cart() {
  // Stores the customer's email address using useState
  const [customerEmail, setCustomerEmail] = useState("");
  //get cart items from redux store
  let cartItems = useSelector((globalState) => globalState.cart);
  //create dispatch to send actions to redux
  let dispatch = useDispatch();
  // Stores the order details to be sent through email
   //calculate total price of all cart products
  let totalAmount = cartItems.reduce(
    (total, item) => total + (item.price * item.quantity),0);
  
// Calculate tax fee (5%)
  let taxFee = totalAmount * 0.05;
  // Calculate platform fee (2%)
  let platformFee = totalAmount * 0.02;
  // Calculate final amount
  let finalAmount = totalAmount + taxFee + platformFee;

const templateParams = {
  order_id: "ORDER123",
  orders: cartItems.map((item) => ({
    name: item.name,
    price: (item.price * item.quantity).toFixed(2),
    units: item.quantity,
  })),
  cost: {
    shipping: platformFee,
    tax:platformFee,
    total: totalAmount.toFixed(2),
  },
  email: customerEmail,
};


// Function to send order confirmation email
let handleCheckout = () => {
  emailjs
    .send(
      "service_k4dvez8",
      "template_l56caon",
      templateParams,
      "ms1iPT7WbJdG7PTmD"
    )
    .then(() => {
      alert("Email sent successfully");
    })
    .catch((error) => {
      alert("Email sending failed");
      console.log(error);
    });
};
 

  return (
    <div className="cart-container">

      <ToastContainer position="top-right" autoClose={5000} />

      <h1>🛒 My Cart Details</h1>

      {cartItems.length === 0 ? (
        <h2>Your Cart is Empty!</h2>
      ) : (
        <>
          <div className="clear-cart">
            <button onClick={() => {
              dispatch(clearCart());
              toast.error("All products removed from cart!");
            }}>
              Clear Cart
            </button>
          </div>

          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>

              <img
                src={item.image}
                alt={item.name}
                className="cart-food-image"
              />

              <div className="cart-item-details">

                <h3>Product Name: {item.name}</h3>

                <h3>Price: ₹{item.price}</h3>

                <h3>Quantity: {item.quantity}</h3>

                <h3 className="total-price">
                  Total Price: ₹{item.price * item.quantity}
                </h3>

                <div className="cart-buttons">

                  <button onClick={() => {
                    dispatch(incrementQuantity(item));
                  }}>
                    +
                  </button>

                  <button onClick={() => {
                    dispatch(removeFromCart(item));
                    toast.error(
                      `Product ${item.name} removed from cart successfully!`
                    );
                  }}>
                    Remove
                  </button>

                  <button onClick={() => {
                    dispatch(decrementQuantity(item));
                  }}>
                    -
                  </button>

                </div>
              </div>
            </div>
          ))}

          <div className="cart-total">
            <h1>The Total Amount is: ₹{totalAmount}</h1>
            <QRCode value = {`upi://pay?pa=divyaboga04@oksbi&pn=DivyaStore&am=${totalAmount.toFixed(2)}&cu=INR`} />
    </div>
    <div>
        <label> 📧 Enter your Gmail to receive order confirmation </label>
        <input
          type="email"
          value={customerEmail}
          onChange={(e) => setCustomerEmail(e.target.value)}
          placeholder="you@example.com"
        />
      </div>
      <button onClick={handleCheckout}>✅ Checkout & Send Email</button>



        </>
      )}

    </div>
  );
}

export default Cart;


