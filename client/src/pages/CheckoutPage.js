import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './CheckoutPage.css'; // 1. Import CSS file

const CheckoutPage = () => {
    const { cartItems, totalPrice, clearCart } = useCart(); // 2. Get clearCart
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    // 3. Add loading and error states
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [cardInfo, setCardInfo] = useState({ name: '', cardNumber: '', expiry: '', cvc: '' });

    const handleInputChange = (e) => {
        setError(''); // Clear error on new input
        setCardInfo({ ...cardInfo, [e.target.name]: e.target.value });
    };

    const handlePayment = async (e) => {
        e.preventDefault();
        if (cartItems.length === 0) return;

        setIsLoading(true); // Start loading
        setError('');

        // In a real app, this part would use Omise.js/Stripe.js to get a token
        const paymentToken = "tokn_test_12345_placeholder";

        try {
            const res = await fetch('http://localhost:5000/api/payment/charge', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'token': `Bearer ${currentUser.accessToken}`
                },
                body: JSON.stringify({ paymentToken, amount: totalPrice, cart: cartItems }),
            });

            if (!res.ok) {
                throw new Error('Payment failed. Please try again.');
            }

            await res.json();
            alert('Payment successful! Your order has been placed.');
            clearCart(); // 4. Clear the cart after successful payment
            navigate('/profile');

        } catch (err) {
            setError(err.message); // Set error message to display on page
        } finally {
            setIsLoading(false); // Stop loading regardless of outcome
        }
    };

    return (
        <div className="checkout-container">
            <h2>Checkout</h2>
            <div className="checkout-layout">
                <div className="order-summary">
                    <h3>Order Summary</h3>
                    {cartItems.map(item => (
                        <div key={item._id} className="summary-item">
                            <span>{item.name} x {item.quantity}</span>
                            <span>฿{(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                    ))}
                    <hr />
                    <h4 className="summary-total">Total: ฿{totalPrice.toLocaleString()}</h4>
                </div>

                <form className="payment-form" onSubmit={handlePayment}>
                    <h3>Payment Details</h3>
                    <input type="text" name="name" placeholder="Name on Card" onChange={handleInputChange} required />
                    <input type="text" name="cardNumber" placeholder="Card Number" onChange={handleInputChange} required />
                    <input type="text" name="expiry" placeholder="MM/YY" onChange={handleInputChange} required />
                    <input type="text" name="cvc" placeholder="CVC" onChange={handleInputChange} required />
                    
                    {error && <p className="error-message">{error}</p>}
                    
                    <button type="submit" disabled={isLoading}>
                        {isLoading ? 'Processing...' : `Pay Now (฿${totalPrice.toLocaleString()})`}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CheckoutPage;