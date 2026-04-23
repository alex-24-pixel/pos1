import React, { useState } from "react";
import productsData from "./data/products";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import SearchBar from "./components/SearchBar";

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      updateQty(product.id, existing.qty + 1);
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }

    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty } : item
      )
    );
  };

  const filteredProducts = productsData.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">

      <div className="card" style={{ flex: 1 }}>
        <h1>Punto de Venta</h1>
        <SearchBar setSearch={setSearch} />
        <ProductList products={filteredProducts} addToCart={addToCart} />
      </div>

      <div className="card" style={{ flex: 1 }}>
        <Cart
          cart={cart}
          removeFromCart={removeFromCart}
          updateQty={updateQty}
        />
      </div>

    </div>
  );
}

export default App;