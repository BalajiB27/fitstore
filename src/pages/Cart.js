import React from "react";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart } = useCart();

  return (
    <div>
      <h2>Your Cart 🛍️</h2>
      {cart.length === 0 ? (
        <p>Cart is empty 😅</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} style={{ margin: "10px" }}>
            {item.name} - ₹{item.price}
            <button onClick={() => removeFromCart(item.id)} style={{ marginLeft: "10px" }}>
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;
