import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext'; // 1. Import the useCart hook
import './GameDetailPage.css';

const GameDetailPage = () => {
    const [game, setGame] = useState(null);
    const [loading, setLoading] = useState(true);
    const { id } = useParams();
    const { addToCart } = useCart(); // 2. Get the addToCart function from our context

    useEffect(() => {
        fetch(`http://localhost:5000/api/games/${id}`)
            .then(res => res.json())
            .then(data => {
                setGame(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching game details:", err);
                setLoading(false);
            });
    }, [id]);

    const handleAddToCart = () => {
        if (game) {
            addToCart(game); // 3. Call the function when the button is clicked
            alert(`${game.name} has been added to your cart!`); // Simple feedback for the user
        }
    };
    
    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    if (!game) {
        return <div className="error">Game not found.</div>;
    }
    
    return (
        <div className="detail-container">
            <img src={game.image} alt={game.name} className="detail-image" />
            <div className="detail-info">
                <h1 className="detail-title">{game.name}</h1>
                <p className="detail-price">฿{game.price.toLocaleString()}</p>
                <p className="detail-description">{game.description}</p>
                {/* 4. Attach the handler to the button's onClick event */}
                <button className="detail-cart-btn" onClick={handleAddToCart}>
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default GameDetailPage;