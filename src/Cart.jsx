
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import './Cart.css';
import { toast, ToastContainer } from "react-toastify";
import {  clearCart, decrementQuantity,  incrementQuantity, removeFromCart} from "./CartSlice";
import {QRCode} from "react-qr-code";
//create cart components
function Cart() {
  //get cart items from redux store
  let cartItems = useSelector((globalState) => globalState.cart);
  //create dispatch to send actions to redux
  let dispatch = useDispatch();
  //calculate total price of all cart products
  let totalAmount = cartItems.reduce(
    (total, item) => total + (item.price * item.quantity),0);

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


        </>
      )}

    </div>
  );
}

export default Cart;


