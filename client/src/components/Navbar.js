import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext'; // 1. Import useAuth
import './Navbar.css';

const Navbar = () => {
    const { cartItems } = useCart();
    const { currentUser, logout } = useAuth(); // 2. Get user info and logout function
    const navigate = useNavigate();
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="navbar">
            <Link to="/" className="nav-title-link">
                <h1>Game Store</h1>
            </Link>
            <div className="nav-links">
                <Link to="/cart" className="nav-cart-link">
                    Cart ({totalItems})
                </Link>

                {currentUser ? (
                    <>
                        {/* เพิ่มลิงก์นี้เข้ามา */}
                        <Link to="/profile" className="nav-user">
                            Hi, {currentUser.name}
                        </Link>
                        <button onClick={handleLogout} className="nav-auth-link">Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="nav-auth-link">Login</Link>
                        <Link to="/register" className="nav-auth-link">Register</Link>
                    </>
                )}
            </div>
        </header>
    );
};

export default Navbar;