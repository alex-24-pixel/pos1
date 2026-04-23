import React from "react";

function CartItem({ item, removeFromCart, updateQty }) {
    return (
        <div className="cart-item">
            <span>{item.name} (${item.price}) x {item.qty}</span>

            <div>
                <button className="qty" onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                <button className="qty" onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
                <button className="delete" onClick={() => removeFromCart(item.id)}>X</button>
            </div>
        </div>
    );
}

export default CartItem;