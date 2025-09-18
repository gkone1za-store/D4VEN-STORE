import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
    const { currentUser } = useAuth();

    // ถ้ามีผู้ใช้ล็อกอินอยู่ ให้แสดงหน้าที่ต้องการ (Outlet)
    // ถ้าไม่มี ให้ส่งกลับไปหน้า login (Navigate)
    return currentUser ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;