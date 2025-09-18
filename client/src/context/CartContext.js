import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => {
    return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const { currentUser } = useAuth();

    useEffect(() => {
        const fetchCart = async () => {
            if (currentUser) {
                try {
                    const res = await fetch('http://localhost:5000/api/cart', {
                        headers: { token: `Bearer ${currentUser.accessToken}` }
                    });
                    const data = await res.json();
                    if (res.ok) {
                        const formattedCart = data.map(item => ({ ...(item.gameId || {}), quantity: item.quantity, _id: item.gameId?._id || item._id }));
                        setCartItems(formattedCart);
                    }
                } catch (err) {
                    console.error("Failed to fetch cart:", err);
                }
            } else {
                setCartItems([]);
            }
        };
        fetchCart();
    }, [currentUser]);

    // --- เติมโค้ดในส่วนนี้ให้สมบูรณ์ ---
    const addToCart = async (game) => {
        if (!currentUser) {
            alert("Please log in to add items to your cart.");
            return;
        }
        try {
            const res = await fetch('http://localhost:5000/api/cart/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    token: `Bearer ${currentUser.accessToken}`
                },
                body: JSON.stringify({ gameId: game._id, quantity: 1 })
            });
            
            if (res.ok) {
                // อัปเดต State ของตะกร้าจากข้อมูลล่าสุดที่ Server ส่งกลับมา
                const updatedCartData = await res.json();
                const formattedCart = updatedCartData.map(item => ({ ...(item.gameId || {}), quantity: item.quantity, _id: item.gameId?._id || item._id }));
                setCartItems(formattedCart);
            } else {
                 console.error("Failed to add item to cart.");
            }
        } catch (err) {
            console.error("Error adding to cart:", err);
        }
    };
    
    const removeFromCart = async (gameId) => {
        // ... (โค้ดเดิมถูกต้องแล้ว)
    };

    const clearCart = async () => {
        // ... (โค้ดเดิมถูกต้องแล้ว)
    };
    
    const totalPrice = cartItems.reduce((total, item) => total + (item.price || 0) * item.quantity, 0);

    const value = {
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        totalPrice
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};