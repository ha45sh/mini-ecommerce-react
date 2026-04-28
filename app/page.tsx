"use client";
import { useState } from "react";

export default function Home() {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, name: "Shirt", price: 500, category: "clothing", image: "/shirt.jpg" },
    { id: 2, name: "Phone", price: 10000, category: "electronics", image: "/phone.jpg" },
    { id: 3, name: "Shoes", price: 1500, category: "clothing", image: "/shoes.jpg" },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  const filtered = products
    .filter((p) => (category === "all" ? true : p.category === category))
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-6 max-w-6xl mx-auto">

      <div className="bg-gray-900 text-white p-4 flex items-center justify-between rounded mb-6">
        <h1 className="text-xl font-bold">MyShop</h1>

        <input
          type="text"
          placeholder="Search products..."
          className="w-1/2 p-2 text-amber-50 rounded outline-none"
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="font-semibold">
          Cart ({cart.length})
        </div>
      </div>

      <div className="flex gap-3 mb-6">
        <button onClick={() => setCategory("all")} className="px-3 py-1 border rounded hover:bg-gray-200">All</button>
        <button onClick={() => setCategory("clothing")} className="px-3 py-1 border rounded hover:bg-gray-200">Clothing</button>
        <button onClick={() => setCategory("electronics")} className="px-3 py-1 border rounded hover:bg-gray-200">Electronics</button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {filtered.map((p) => (
          <div key={p.id} className="border rounded-lg p-4 shadow hover:shadow-lg transition">
            <img src={p.image} className="w-full h-40 object-cover rounded" />

            <h2 className="text-lg font-semibold mt-2">{p.name}</h2>
            <p className="text-gray-600">₹{p.price}</p>

            <button
              onClick={() => addToCart(p)}
              className="bg-yellow-400 w-full mt-3 py-1 rounded hover:bg-yellow-500"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 p-5 border rounded-lg shadow">
        <h2 className="text-xl font-bold mb-3">Cart</h2>

        {cart.length === 0 ? (
          <p className="text-gray-500">No items in cart</p>
        ) : (
          cart.map((item, index) => (
            <div key={index} className="flex justify-between items-center border-b py-2">
              <span>{item.name} - ₹{item.price}</span>
              <button
                onClick={() => removeFromCart(index)}
                className="text-red-500 hover:text-red-700"
              >
                Remove
              </button>
            </div>
          ))
        )}

        <h3 className="mt-4 text-lg font-bold text-green-600">
          Total: ₹{totalPrice}
        </h3>
      </div>
    </div>
  );
}