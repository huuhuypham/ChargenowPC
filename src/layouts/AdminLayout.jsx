// src/layouts/AdminLayout.jsx

import React from 'react';
import { Layout, Menu, Input, Avatar, Badge, Space, Dropdown } from 'antd';
import {
  AppstoreOutlined,
  DashboardOutlined,
  UnorderedListOutlined,
  UserOutlined,
  SettingOutlined,
  BellOutlined,
  GlobalOutlined,
  DownOutlined,
  HistoryOutlined,
  ToolOutlined,
  FileTextOutlined,
  CheckSquareOutlined,
  BuildOutlined,
  MenuOutlined,
} from '@ant-design/icons';
import { Outlet, Link } from 'react-router-dom';
import './AdminLayout.css'; // Import file CSS

const { Header, Content, Sider } = Layout;
const { Search } = Input;

// Hàm để tạo item cho menu
function getItem(label, key, icon, children, type) {
  return { key, icon, children, label, type };
}

// Cấu trúc menu đa cấp giống ảnh mẫu
const menuItems = [
  getItem('Dashboard', 'sub1', <DashboardOutlined />, [
    getItem(<Link to="/stations">All pages</Link>, '1'),
    getItem(<Link to="/dashboard">Report</Link>, '2'),
    getItem(<Link to="/register">Register</Link>, '3'),

    getItem('Task', '4'),
  ]),
  getItem('Features', 'sub2', <CheckSquareOutlined />, [
    getItem('Option 5', '5'),
    getItem('Option 6', '6'),
  ]),
  getItem('Users', 'sub3', <UserOutlined />),
  getItem('Maintenance', 'sub4', <ToolOutlined />),
  getItem('Stations', 'sub5', <UnorderedListOutlined />, [
    getItem(<Link to="/stations">All Stations</Link>, '9'),
    getItem('Option 10', '10'),
    getItem('Option 11', '11'),
    getItem('Option 12', '12'),
  ]),
  getItem('History', 'sub6', <HistoryOutlined />),
  getItem('Settings', 'sub7', <SettingOutlined />),
  getItem('Template pages', 'sub8', <BuildOutlined />),
];

// Dropdown cho ngôn ngữ
const languageMenu = (
  <Menu>
    <Menu.Item key="en">English</Menu.Item>
    <Menu.Item key="vi">Tiếng Việt</Menu.Item>
  </Menu>
);

const AdminLayout = () => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider className="site-sider" width={250}>
        <div className="logo-container">
          <h1 className="logo-text">LOGO</h1>
        </div>
        <Menu
          theme="dark"
          defaultSelectedKeys={['1']}
          defaultOpenKeys={['sub1']}
          mode="inline"
          items={menuItems}
        />
        <div className="account-section">
          <Avatar src="https://i.pravatar.cc/150?u=huypham" />
          <div className="account-info">
            <span className="account-name">Huy Pham</span>
            <span className="account-role">Account settings</span>
          </div>
          <SettingOutlined />
        </div>
      </Sider>
      <Layout>
        <Header className="site-header">
          <div className="header-left">
            <MenuOutlined className="menu-toggle-icon" />
            <Search placeholder="Search here..." className="header-search" />
          </div>
          <div className="header-right">
            <Space size="large">
              <Dropdown overlay={languageMenu}>
                <a onClick={(e) => e.preventDefault()} className="lang-dropdown">
                  <GlobalOutlined /> English <DownOutlined />
                </a>
              </Dropdown>
              <Badge count={5}>
                <BellOutlined style={{ fontSize: '20px' }} />
              </Badge>
              <Avatar src="https://i.pravatar.cc/150?u=admin" />
            </Space>
          </div>
        </Header>
        <Content className="site-content">
          <div className="site-content-card">
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminLayout;