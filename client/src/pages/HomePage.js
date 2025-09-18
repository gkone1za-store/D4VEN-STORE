import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Import Link
import GameCard from '../components/GameCard'; // Adjust path

const HomePage = () => {
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/games')
            .then(response => response.json())
            .then(data => {
                setGames(data);
                setLoading(false);
            })
            .catch(error => {
                console.error("There was an error fetching the games:", error);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div>Loading games...</div>;
    }

    return (
        <div className="game-container">
            {games.length > 0 ? (
                games.map(game => (
                    // Wrap the GameCard with a Link
                    <Link to={`/game/${game._id}`} key={game._id} className="game-link">
                        <GameCard game={game} />
                    </Link>
                ))
            ) : (
                <p>No games found. Please add some to the database.</p>
            )}
        </div>
    );
};

export default HomePage;