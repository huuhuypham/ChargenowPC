// src/routes/AppRoutes.jsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AdminLayout from '../layouts/AdminLayout';
import StationsPage from '../pages/StationsPage';
import LoginPage from '../pages/LoginPage';
import StationDetailPage from '../pages/StationDetailPage';
import DashboardPage from '../pages/DashboardPage'; // Ví dụ một trang khác
import RegisterStationPage from '../pages/RegisterStationPage';
import AdminStationsPage from '../pages/AdminStationsPage';
const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* == NHÓM 1: CÁC ROUTE ĐỘC LẬP, KHÔNG CÓ LAYOUT == */}
        {/* Route cho trang Login sẽ nằm ở đây */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<LoginPage />} /> {/* Thường thì trang chủ cũng là trang login */}
        
        {/* == NHÓM 2: CÁC ROUTE SỬ DỤNG ADMINLAYOUT == */}
        {/* Tất cả các Route lồng bên trong sẽ được bọc bởi AdminLayout */}
        <Route element={<AdminLayout />}>
          {/* <Route path="/dashboard" element={<DashboardPage />} /> */}
          <Route path="/stations" element={<StationsPage />} />
          <Route path="/my-stations" element={<StationsPage />} />
          <Route path="/stations/:id" element={<StationDetailPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/register" element={<RegisterStationPage />} />
          <Route path="/admin" element={<AdminStationsPage />} />.


          {/* Thêm các route khác cần layout admin ở đây */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;