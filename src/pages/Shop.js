import React from "react";
import { useCart } from "../context/CartContext";

const products = [
  { id: 1, name: "Dumbbell", price: 500 },
  { id: 2, name: "Yoga Mat", price: 300 },
  { id: 3, name: "Protein Powder", price: 1200 },
];

function Shop() {
  const { addToCart } = useCart();

  return (
    <div>
      <h2>Shop 🛒</h2>
      {products.map((p) => (
        <div key={p.id} style={{ margin: "10px" }}>
          {p.name} - ₹{p.price}
          <button onClick={() => addToCart(p)} style={{ marginLeft: "10px" }}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Shop;
