import React, { useState, useEffect, useCallback } from 'react';
import { ShieldCheck, ShieldX, Clock, Filter, MapPin, MoreHorizontal } from 'lucide-react';
import * as adminService from '../services/adminService'; // Import the actual service

const StatusBadge = ({ status }) => {
    // Cập nhật màu sắc và thêm viền để trông tinh tế hơn
    const config = {
        Pending: { icon: <Clock className="w-4 h-4" />, text: 'Chờ duyệt', classes: 'bg-amber-500/10 text-amber-400 border border-amber-500/30' },
        Approved: { icon: <ShieldCheck className="w-4 h-4" />, text: 'Đã duyệt', classes: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' },
        Rejected: { icon: <ShieldX className="w-4 h-4" />, text: 'Bị từ chối', classes: 'bg-rose-500/10 text-rose-400 border border-rose-500/30' },
    };
    const current = config[status] || config.Pending;
    return (
        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${current.classes}`}>
            {current.icon}
            {current.text}
        </span>
    );
};

const AdminStationsPage = () => {
    const [stations, setStations] = useState([]);
    const [filter, setFilter] = useState(''); // '', 'Pending', 'Approved', 'Rejected'
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchStations = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            // Now calling the real API service
            const data = await adminService.getStationsForAdmin(filter);
            setStations(data);
        } catch (err) {
            setError('Không thể tải danh sách trạm sạc.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [filter]);

    useEffect(() => {
        fetchStations();
    }, [fetchStations]);

    const handleUpdateStatus = async (id, newStatus) => {
        // Vô hiệu hóa các nút trên hàng đang xử lý
        setStations(stations.map(s => s.id === id ? { ...s, isUpdating: true } : s));
        try {
            // Now calling the real API service
            await adminService.updateStationStatus(id, newStatus);
            // Cập nhật lại danh sách để thấy thay đổi
            fetchStations(); 
        } catch (err) {
            alert(`Lỗi khi cập nhật trạng thái cho trạm ${id}`);
            // Bật lại các nút nếu có lỗi
            setStations(stations.map(s => s.id === id ? { ...s, isUpdating: false } : s));
        }
    };

    return (
        <div className="bg-gray-900 min-h-screen text-white p-4 sm:p-6 md:p-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Quản lý trạm sạc</h1>
                        <p className="text-gray-400 mt-1">Xem xét và phê duyệt các trạm sạc mới.</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Filter className="w-5 h-5 text-gray-400" />
                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        >
                            <option value="">Tất cả trạng thái</option>
                            <option value="Pending">Chờ duyệt</option>
                            <option value="Approved">Đã duyệt</option>
                            <option value="Rejected">Bị từ chối</option>
                        </select>
                    </div>
                </div>

                <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-md overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-700/50">
                                <tr>
                                    <th className="p-4 text-sm font-semibold text-gray-300">Trạm sạc</th>
                                    <th className="p-4 text-sm font-semibold text-gray-300">Chủ sở hữu</th>
                                    <th className="p-4 text-sm font-semibold text-gray-300">Ngày gửi</th>
                                    <th className="p-4 text-sm font-semibold text-gray-300 text-center">Trạng thái</th>
                                    <th className="p-4 text-sm font-semibold text-gray-300 text-center">Hành động</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td colSpan="5" className="text-center p-8 text-gray-400">Đang tải dữ liệu...</td></tr>
                                ) : error ? (
                                    <tr><td colSpan="5" className="text-center p-8 text-red-400">{error}</td></tr>
                                ) : stations.length === 0 ? (
                                    <tr><td colSpan="5" className="text-center p-8 text-gray-400">Không có trạm sạc nào phù hợp.</td></tr>
                                ) : (
                                    stations.map(station => (
                                        <tr key={station.id} className="border-t border-gray-700 hover:bg-gray-700/50 transition-colors">
                                            <td className="p-4 align-top">
                                                <p className="font-semibold text-white">{station.name}</p>
                                                <p className="text-sm text-gray-400 flex items-center gap-2 mt-1">
                                                    <MapPin className="w-4 h-4 flex-shrink-0" />
                                                    {station.address}
                                                </p>
                                            </td>
                                            <td className="p-4 align-top">
                                                <p className="font-medium text-white">{station.ownerFullName}</p>
                                                <p className="text-sm text-gray-400">{station.ownerEmail}</p>
                                            </td>
                                            <td className="p-4 align-top text-gray-300">
                                                {new Date(station.createdAt).toLocaleDateString('vi-VN')}
                                            </td>
                                            <td className="p-4 align-top text-center">
                                                <StatusBadge status={station.approvalStatus} />
                                            </td>
                                            <td className="p-4 align-top text-center">
                                                {station.approvalStatus === 'Pending' ? (
                                                    <div className="flex justify-center gap-2">
                                                        <button 
                                                            onClick={() => handleUpdateStatus(station.id, 'Approved')}
                                                            disabled={station.isUpdating}
                                                            className="px-3 py-1 bg-emerald-600 text-white hover:bg-emerald-500 rounded-md text-sm font-semibold disabled:opacity-50 disabled:cursor-wait transition-colors"
                                                        >
                                                            Duyệt
                                                        </button>
                                                        <button 
                                                            onClick={() => handleUpdateStatus(station.id, 'Rejected')}
                                                            disabled={station.isUpdating}
                                                            className="px-3 py-1 bg-rose-600 text-white hover:bg-rose-500 rounded-md text-sm font-semibold disabled:opacity-50 disabled:cursor-wait transition-colors"
                                                        >
                                                            Từ chối
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <button className="text-gray-500 cursor-not-allowed"><MoreHorizontal /></button>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminStationsPage;
