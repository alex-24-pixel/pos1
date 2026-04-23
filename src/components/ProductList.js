import React from "react";

function ProductList({ products, addToCart }) {
    return (
        <div>
            <h2>Productos</h2>
            {products.map((product) => (
                <div className="product">
                    <span>{product.name} - ${product.price}</span>
                    <button onClick={() => addToCart(product)}>Agregar</button>
                </div>
            ))}
        </div>
    );
}

export default ProductList;