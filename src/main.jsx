// src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css'; // File CSS tùy chỉnh của chúng ta
import { ConfigProvider, theme } from 'antd';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ConfigProvider
      theme={{
        // 1. Kích hoạt thuật toán cho theme tối
        algorithm: theme.darkAlgorithm,

        // 2. Tùy chỉnh các màu sắc và thuộc tính chung (token)
        token: {
          // Màu xanh lá cây làm màu chủ đạo (giống trong ảnh)
          colorPrimary: '#34d399', // Gần giống màu nút "Approved" và thanh search

          // Tùy chỉnh màu cho các trạng thái
          colorSuccess: '#34d399',
          colorError: '#ef4444',
          colorWarning: '#f97316',

          // Màu nền chính của các component như Table, Input...
          colorBgContainer: '#1f2937', // Màu xám-xanh đậm
          
          // Bo góc cho các component
          borderRadius: 8,
        },
      }}
    >
      <App />
    </ConfigProvider>
  </React.StrictMode>,
);