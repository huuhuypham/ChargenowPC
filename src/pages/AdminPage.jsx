import React from 'react';
import { Table, Tag, Space, Avatar, Button } from 'antd';
import {
  EditOutlined,
  DeleteOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  SyncOutlined,
} from '@ant-design/icons';

// Dữ liệu mẫu để hiển thị
const fakeData = [
  {
    key: '1',
    name: 'Trạm Sạc Mai Phương',
    date: '18/06/2024',
    location: 'Road Z District 1 City A',
    user: { name: 'John Carter', avatar: 'https://i.pravatar.cc/150?u=johncarter' },
    status: 'Approved',
  },
  {
    key: '2',
    name: 'Trạm Sạc Sài Gòn 1',
    date: '20/06/2024',
    location: 'Road Z District 1 City A',
    user: { name: 'Sophie Moore', avatar: 'https://i.pravatar.cc/150?u=sophiemoore' },
    status: 'Rejected',
  },
  {
    key: '3',
    name: 'Trạm Sạc Vinfast 1',
    date: '20/06/2024',
    location: 'Road Z District 1 City A',
    user: { name: 'Matt Cannon', avatar: 'https://i.pravatar.cc/150?u=mattcannon' },
    status: 'Pending',
  },
  {
    key: '4',
    name: 'Trạm Sạc Bến Thành',
    date: '27/06/2024',
    location: 'Road Z District 1 City A',
    user: { name: 'Andy Smith', avatar: 'https://i.pravatar.cc/150?u=andysmith' },
    status: 'Rejected',
  },
   {
    key: '5',
    name: 'Trạm Sạc Sài Gòn 3',
    date: '29/06/2024',
    location: 'Road Z District 1 City A',
    user: { name: 'Lilly Woods', avatar: 'https://i.pravatar.cc/150?u=lillywoods' },
    status: 'Pending',
  },
];

const AdminPage = () => {
  // Hàm để render Tag trạng thái với icon và màu sắc tương ứng
  const getStatusTag = (status) => {
    if (status === 'Approved') {
      return (
        <Tag icon={<CheckCircleOutlined />} color="success">
          Approved
        </Tag>
      );
    }
    if (status === 'Rejected') {
      return (
        <Tag icon={<CloseCircleOutlined />} color="error">
          Rejected
        </Tag>
      );
    }
    return (
      <Tag icon={<SyncOutlined spin />} color="warning">
        Pending
      </Tag>
    );
  };

  // Định nghĩa các cột cho bảng
  const columns = [
    {
      title: 'Name of station',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: 'Location',
      dataIndex: 'location',
      key: 'location',
    },
    {
      title: 'User request',
      dataIndex: 'user',
      key: 'user',
      render: (user) => (
        <Space>
          <Avatar src={user.avatar}>{user.name[0]}</Avatar>
          <span>{user.name}</span>
        </Space>
      ),
    },
    {
      title: 'Status',
      key: 'status',
      dataIndex: 'status',
      render: (status) => getStatusTag(status),
    },
    {
      title: 'Action',
      key: 'action',
      render: () => (
        <Space size="middle">
          <Button icon={<EditOutlined />} />
          <Button icon={<DeleteOutlined />} danger />
        </Space>
      ),
    },
  ];

  return (
    <>
      <h2 style={{ color: '#fff', marginBottom: '24px' }}>All Stations</h2>
      <Table
        columns={columns}
        dataSource={fakeData}
        rowKey="key"
        pagination={{ position: ['bottomRight'] }}
      />
    </>
  );
};

export default AdminPage;