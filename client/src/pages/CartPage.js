import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import './CartPage.css';

const CartPage = () => {
    // ดึงฟังก์ชันที่ต้องการมาใช้งาน
    const { cartItems, totalPrice, removeFromCart, clearCart } = useCart();

    if (cartItems.length === 0) {
        return (
            <div className="cart-empty">
                <h2>Your cart is empty.</h2>
                <Link to="/" className="btn-shop">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="cart-container">
            <div className="cart-header"> {/* เพิ่มส่วนหัวเพื่อให้ปุ่ม Clear Cart อยู่สวยงาม */}
                <h2>Your Shopping Cart</h2>
                <button onClick={clearCart} className="btn-clear-cart">Clear All</button>
            </div>
            <div className="cart-items-list">
                {cartItems.map(item => (
                    <div key={item._id} className="cart-item">
                        <img src={item.image} alt={item.name} className="cart-item-image" />
                        <div className="cart-item-details">
                            <h3>{item.name}</h3>
                            <p>Price: ฿{item.price.toLocaleString()}</p>
                            <p>Quantity: {item.quantity}</p>
                        </div>
                        <div className="cart-item-actions"> {/* เพิ่มส่วนนี้ */}
                            <p className="cart-item-price">฿{(item.price * item.quantity).toLocaleString()}</p>
                            <button onClick={() => removeFromCart(item._id)} className="btn-remove">Remove</button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="cart-summary">
                <h3>Total: ฿{totalPrice.toLocaleString()}</h3>
                {/* แก้ไขปุ่มให้เป็น Link */}
                <Link to="/checkout" className="btn-checkout">
                    Proceed to Checkout
                </Link>
            </div>
        </div>
    );
};

export default CartPage;