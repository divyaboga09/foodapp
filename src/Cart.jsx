
import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import './Cart.css'
import { toast, ToastContainer } from 'react-toastify'
import { clearCart, decrementQuantity, incrementQuantity, removeFromCart } from './CartSlice'
import { QRCode } from 'react-qr-code'
import emailjs from "@emailjs/browser";
import Swal from 'sweetalert2'
import confetti from 'canvas-confetti'

//creates cart components
function Cart() {

  //get cart items from redux store
  let cartItems = useSelector((globalState) => globalState.cart)

  //create dispatch to send actions to redux
  let dispatch = useDispatch()

  //create navigate for page redirection
  const navigate = useNavigate();

  let grandTotal = cartItems.reduce(
    (total, item) => total + (item.price * item.quantity), 0)

  // Calculate 5% tax
  let tax = grandTotal * 0.05;

  //Calculate shipping fee
  let shipping = 40;

  // Calculate final amount
  grandTotal = grandTotal + tax + shipping;

  // Create state to store customer email
  const [customerEmail, setCustomerEmail] = useState("");

  let handleCheckout = () => {

    // Generate random order ID
    let orderId = "ORDER" + Math.floor(100000 + Math.random() * 900000);

    // Stores the order details to be sent through email
    const templateParams = {
      order_id: orderId,

      orders: cartItems.map((item) => ({
        name: item.name,
        price: (item.price * item.quantity).toFixed(2),
        units: item.quantity,
        image: item.image,
      })),

      shipping: shipping.toFixed(2),
      tax: tax.toFixed(2),
      total: grandTotal.toFixed(2),
      email: customerEmail,
    };

    console.log("EmailJS Template Params:", templateParams);

    emailjs
      .send(
        "service_k4dvez8",
        "template_l56caon",
        templateParams,
        "ms1iPT7WbJdG7PTmD"
      )
      .then(() => {

        // Order confirmation popup
        Swal.fire({
          icon: "success",
          title: "🎉 Order Placed!",
          text: `Your order has been placed successfully.\nOrder ID: ${orderId}`,

          showConfirmButton: true,
          confirmButtonText: "Track Order",
          confirmButtonColor: "#2563eb",

          showCancelButton: true,
          cancelButtonText: "Close",
          cancelButtonColor: "#ef4444",

          timer: 3000,
          timerProgressBar: true,

        }).then(() => {

          // Create cute heart shapes
          const heartShape = confetti.shapeFromText({
            text: "💗",
            scalar: 2,
          });

          // Floating hearts for 5 seconds
          const duration = 5 * 1000;
          const end = Date.now() + duration;

          // Floating heart animation
          (function frame() {
            confetti({
              particleCount: 5,
              spread: 100,
              startVelocity: 20,
              gravity: -0.3,
              ticks: 250,
              scalar: 2,
              shapes: [heartShape],
              origin: { x: Math.random(), y: 1 },
              drift: 0,
            });

            if (Date.now() < end) {
              requestAnimationFrame(frame);
            }
          })();

          // Redirect countdown
          Swal.fire({
            title: "⚡ Redirecting...",
            html: 'Taking you to MyOrders in <b>3</b> seconds',
            timer: 3000,
            timerProgressBar: true,
            showConfirmButton: false,

            didOpen: () => {
              const timer = Swal.getPopup().querySelector("b");

              const interval = setInterval(() => {
                timer.textContent = Math.ceil(Swal.getTimerLeft() / 1000);
              }, 100);

              Swal.getPopup().addEventListener("close", () => {
                clearInterval(interval);
              });
            },

          }).then(() => {
            navigate("/myorders");
          });

        });

      })
      .catch((error) => {
        console.log("Email sending failed:", error);
        alert("Email sending failed!");
      });

  };

  return (
    <div className="cart-container">

      <ToastContainer position="top-right" autoClose={3000} />

      {/*checks whether the cart is empty*/}
      {cartItems.length === 0 ? (

        <div className="empty-cart">
          <h2>Your Cart is Empty!</h2>
          <p>Add your favourite products to get started.</p>
        </div>
      ) : (
        <>
          <div className="cart-heading">
            <h2>Shopping Items ({cartItems.length})</h2>
          </div>

          {/*clear all products from cart*/}
          <button
            className="clear-cart-btn"
            onClick={() => {
              dispatch(clearCart());
              toast.success("Cart cleared successfully!");
            }}
          >
            Clear Cart
          </button>

          {/*displays each cart product using map*/}
          {cartItems.map((item) => (

            <div className="cart-item" key={item.id}>

              <img
                src={item.image}
                alt={item.name}
                className="cart-image"
              />

              <div className="cart-details">
                <h3>{item.name}</h3>
                <p>Price: ₹{item.price}</p>
                <p>Quantity: {item.quantity}</p>
              </div>

              <div className="cart-total">
                <h3>₹{item.price * item.quantity}</h3>
                <p>Total Price</p>
              </div>

              <div className="quantity-buttons">

                <button
                  className="increment-btn"
                  onClick={() => {
                    dispatch(incrementQuantity(item));
                    toast.success(`Product ${item.name} quantity increased!`);
                  }}
                >
                  +
                </button>

                <button
                  className="decrement-btn"
                  onClick={() => {
                    dispatch(decrementQuantity(item));
                    toast.error(`Product ${item.name} quantity decreased!`);
                  }}
                >
                  -
                </button>

                <button
                  className="remove-btn"
                  onClick={() => {
                    dispatch(removeFromCart(item));
                    toast.error(`Product ${item.name} removed from cart successfully!`);
                  }}
                >
                  Remove
                </button>

              </div>

            </div>

          ))}

          {/*displays grandtotal and qr code*/}
          <div className="grand-total">
            <h2>Grand Total: ₹{grandTotal.toFixed(2)}</h2>
            <p>Scan Here To Pay Via UPI</p>

            <QRCode value={`upi://pay?pa=9640785006@ybl&pn=QuickStore&am=${grandTotal.toFixed(2)}&cu=INR`} />
          </div>

          <div>
            <label>📧 Enter your Gmail to receive order confirmation</label>

            <input
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <button onClick={handleCheckout}>
            ✅ Checkout & Send Email
          </button>

        </>
      )}
    </div>
  );
}
//exports cart component
export default Cart;
