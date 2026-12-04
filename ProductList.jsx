import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";

const plantsArray = [
  {
    category: "Air Purifying Plants",
    plants: [
      {
        name: "Snake Plant",
        image: "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=600&q=80",
        description: "Produces oxygen at night and requires minimal care.",
        cost: "$15",
      },
      {
        name: "Spider Plant",
        image: "https://images.unsplash.com/photo-1572688484479-233d7123563b?auto=format&fit=crop&w=600&q=80",
        description: "Great for hanging baskets and helps filter indoor air.",
        cost: "$12",
      },
      {
        name: "Peace Lily",
        image: "https://images.unsplash.com/photo-1593691409090-59d6dac16575?auto=format&fit=crop&w=600&q=80",
        description: "Elegant white blooms and thrives in low-light spaces.",
        cost: "$18",
      },
    ],
  },
  {
    category: "Aromatic Fragrant Plants",
    plants: [
      {
        name: "Lavender",
        image: "https://images.unsplash.com/photo-1565011523534-747a8601f10a?auto=format&fit=crop&w=600&q=80",
        description: "Calming fragrance and loves bright sunlight.",
        cost: "$20",
      },
      {
        name: "Jasmine",
        image: "https://images.unsplash.com/photo-1592729645009-b2b084133d58?auto=format&fit=crop&w=600&q=80",
        description: "Sweet-scented blossoms ideal for sunny rooms or balconies.",
        cost: "$16",
      },
    ],
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [addedToCart, setAddedToCart] = useState({});

  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleAddToCart = (plant) => {
    const numericCost = parseFloat(plant.cost.replace("$", ""));
    dispatch(
      addItem({
        name: plant.name,
        image: plant.image,
        cost: numericCost,
      })
    );
    setAddedToCart((prev) => ({ ...prev, [plant.name]: true }));
  };

  return (
    <div>
      <nav className="navbar">
        <h3>Paradise Nursery</h3>
        <div>Cart Items: {totalQuantity}</div>
      </nav>

      <div className="product-grid">
        {plantsArray.map((categoryObj) => (
          <div key={categoryObj.category}>
            <h2>{categoryObj.category}</h2>
            <div className="plants-list">
              {categoryObj.plants.map((plant) => {
                const isAdded = !!addedToCart[plant.name];
                return (
                  <div key={plant.name} className="plant-card">
                    <img src={plant.image} alt={plant.name} width="180" />
                    <h4>{plant.name}</h4>
                    <p>{plant.description}</p>
                    <p>
                      <strong>{plant.cost}</strong>
                    </p>
                    <button
                      onClick={() => handleAddToCart(plant)}
                      disabled={isAdded}
                    >
                      {isAdded ? "Added to Cart" : "Add to Cart"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
