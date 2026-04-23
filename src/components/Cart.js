import React from "react";
import CartItem from "./CartItem";

function Cart({ cart, removeFromCart, updateQty }) {
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const itbis = subtotal * 0.18;
    const total = subtotal + itbis;

    return (
        <div>
            <h2>Carrito</h2>

            {cart.map((item) => (
                <CartItem
                    key={item.id}
                    item={item}
                    removeFromCart={removeFromCart}
                    updateQty={updateQty}
                />
            ))}

            <div className="total">
                <p>Subtotal: ${subtotal.toFixed(2)}</p>
                <p>ITBIS: ${itbis.toFixed(2)}</p>
                <strong>Total: ${total.toFixed(2)}</strong>
            </div>
        </div>
    );
}

export default Cart;