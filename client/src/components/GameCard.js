import React from 'react';
import './GameCard.css';
import { useCart } from '../context/CartContext'; // 1. Import useCart
import { useAuth } from '../context/AuthContext'; // 2. Import useAuth

const GameCard = ({ game }) => {
    const { addToCart } = useCart(); // 3. Get addToCart function
    const { currentUser } = useAuth(); // 4. Get current user

    const handleAddToCart = (e) => {
        // 5. Prevent the click from navigating to the detail page
        e.preventDefault(); 
        
        if (!currentUser) {
            alert("Please log in to add items to your cart.");
            return;
        }
        addToCart(game);
        alert(`${game.name} was added to your cart!`);
    };

    const priceFormatted = game.price.toLocaleString('en-US');

    return (
        // The Link component should be in HomePage.js, this div is the card itself
        <div className="game-card">
            <img src={game.image} alt={game.name} className="game-image" />
            <div className="game-info">
                <h3 className="game-title">{game.name}</h3>
                <p className="game-price">฿{priceFormatted}</p>
            </div>
            {/* 6. Attach the handleAddToCart function to the button */}
            <button className="add-to-cart-btn" onClick={handleAddToCart}>
                Add to Cart
            </button>
        </div>
    );
};

export default GameCard;