import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
    const { currentUser } = useAuth();

    // ตรวจสอบอีกครั้งเผื่อกรณีที่เข้ามาหน้านี้ได้แต่ข้อมูลยังโหลดไม่เสร็จ
    if (!currentUser) {
        return <div>Loading user profile...</div>;
    }

    return (
        <div style={{ padding: '2rem', maxWidth: '600px', margin: 'auto' }}>
            <h2>User Profile</h2>
            <p><strong>Name:</strong> {currentUser.name}</p>
            <p><strong>Email:</strong> {currentUser.email}</p>
            <p><strong>User ID:</strong> {currentUser._id}</p>
            <Link to="/orders" style={{ marginTop: '2rem', display: 'inline-block' }}>
                View My Order History
            </Link>
        </div>
    );
};

export default ProfilePage;