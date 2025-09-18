import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import './OrderHistoryPage.css';

const OrderHistoryPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { currentUser } = useAuth();

    useEffect(() => {
        const fetchOrders = async () => {
            if (!currentUser) return;
            try {
                const res = await fetch('http://localhost:5000/api/orders', {
                    headers: { token: `Bearer ${currentUser.accessToken}` }
                });
                const data = await res.json();
                setOrders(data);
            } catch (err) {
                console.error("Failed to fetch orders:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, [currentUser]);

    if (loading) return <div>Loading order history...</div>;

    return (
        <div className="order-history-container">
            <h2>My Orders</h2>
            {orders.length === 0 ? (
                <p>You have no past orders.</p>
            ) : (
                <div className="orders-list">
                    {orders.map(order => (
                        <div key={order._id} className="order-card">
                            <div className="order-header">
                                <span>Order ID: {order._id}</span>
                                <span>Date: {new Date(order.createdAt).toLocaleDateString()}</span>
                                <span>Total: ฿{order.amount.toLocaleString()}</span>
                                <span className={`order-status ${order.status}`}>{order.status}</span>
                            </div>
                            <div className="order-products">
                                {order.products.map(product => (
                                    <div key={product.gameId._id} className="product-item">
                                        <img src={product.gameId.image} alt={product.gameId.name} />
                                        <span>{product.gameId.name} x {product.quantity}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default OrderHistoryPage;