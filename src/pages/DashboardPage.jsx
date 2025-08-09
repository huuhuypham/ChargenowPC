import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { getGlobalStats, getRevenueOverTime, getTopStations } from '../services/statisticsService';
import { DollarSign, Zap, ListChecks, MapPin, Users } from 'lucide-react';

// --- Component chính cho trang Dashboard ---
const DashboardPage = () => {
    const [globalStats, setGlobalStats] = useState(null);
    const [revenueData, setRevenueData] = useState([]);
    const [topStations, setTopStations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setLoading(true);
                // Gọi đồng thời tất cả các API để tăng tốc độ tải
                const [stats, revenue, stations] = await Promise.all([
                    getGlobalStats(),
                    getRevenueOverTime(30), // Lấy dữ liệu 30 ngày gần nhất
                    getTopStations(5)      // Lấy top 5 trạm
                ]);

                setGlobalStats(stats);
                setRevenueData(revenue);
                setTopStations(stations);
            } catch (err) {
                setError('Không thể tải dữ liệu thống kê. Vui lòng thử lại sau.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) return <div className="p-6 text-center text-white">Đang tải dữ liệu Dashboard...</div>;
    if (error) return <div className="p-6 text-center text-red-500">{error}</div>;
    if (!globalStats) return <div className="p-6 text-center text-white">Không có dữ liệu để hiển thị.</div>;

    return (
        <div className="p-4 sm:p-6 md:p-8 bg-gray-900 min-h-screen text-white">
            <h1 className="text-3xl font-bold mb-6">Tổng quan hệ thống</h1>

            {/* Các thẻ thống kê tổng quan */}
            <div className="grid gap-5 mb-9" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
                <StatCard icon={<DollarSign />} title="Tổng doanh thu" value={`${(globalStats.totalRevenue / 1000000).toFixed(2)}M`}  color="green" />
                <StatCard icon={<Zap />} title="Năng lượng đã tiêu thụ" value={globalStats.totalEnergyConsumedKWh.toLocaleString()}  color="yellow" />
                <StatCard icon={<ListChecks />} title="Tổng phiên sạc" value={globalStats.totalChargingSessions.toLocaleString()} color="blue" />
                <StatCard icon={<MapPin />} title="Tổng số trạm" value={globalStats.totalStations.toLocaleString()} color="purple" />
                <StatCard icon={<Users />} title="Tổng người dùng" value={globalStats.totalUsers.toLocaleString()} color="pink" />
            </div>

            {/* Biểu đồ và bảng */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Biểu đồ doanh thu */}
                <div className="lg:col-span-2 bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-semibold mb-4">Doanh thu trong 30 ngày qua</h2>
                    <RevenueChart data={revenueData} />
                </div>

                {/* Bảng Top trạm sạc */}
                <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h2 className="text-xl font-semibold mb-4">Top 5 trạm sạc</h2>
                    <TopStationsTable stations={topStations} />
                </div>
            </div>
        </div>
    );
};

// --- Các component con ---

const StatCard = ({ icon, title, value, unit, color }) => {
    const colorClasses = {
        green: 'text-green-400',
        yellow: 'text-yellow-400',
        blue: 'text-blue-400',
        purple: 'text-purple-400',
        pink: 'text-pink-400',
    };
    return (
        <div className="bg-gray-800 p-5 rounded-lg shadow-lg flex flex-col gap-2 justify-between min-w-0">
            {/* Tiêu đề + icon */}
            <div className="flex items-start justify-between">
                <p className="text-sm text-gray-400 font-medium break-words text-left flex-1">
                    {title}
                </p>
                <div className={`${colorClasses[color]} flex-shrink-0 ml-2`}>
                    {React.cloneElement(icon, { size: 24 })}
                </div>
            </div>
            {/* Giá trị + đơn vị, cho phép wrap xuống dòng nếu cần */}
            <div className="flex flex-wrap items-baseline gap-1">
                <p className="text-3xl font-bold text-left">{value}</p>
                {unit && (
                    <span className="text-base font-normal text-gray-500 text-left">
                        {unit}
                    </span>
                )}
            </div>
        </div>
    );
};



const RevenueChart = ({ data }) => {
    // Định dạng lại ngày tháng cho dễ đọc
    const formattedData = data.map(item => ({
        ...item,
        date: new Date(item.date).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' }),
    }));

    return (
        <ResponsiveContainer width="100%" height={300}>
            <LineChart data={formattedData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                <XAxis dataKey="date" stroke="#A0AEC0" />
                <YAxis stroke="#A0AEC0" tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`} />
                <Tooltip
                    contentStyle={{ backgroundColor: '#2D3748', border: 'none' }}
                    labelStyle={{ color: '#E2E8F0' }}
                    formatter={(value) => [`${value.toLocaleString()} VND`, 'Doanh thu']}
                />
                <Legend />
                <Line type="monotone" dataKey="value" name="Doanh thu" stroke="#38B2AC" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }} />
            </LineChart>
        </ResponsiveContainer>
    );
};

const TopStationsTable = ({ stations }) => {
    return (
        <div className="space-y-6">
            {stations.map((station, index) => (
                <div key={station.stationId} className="flex items-start gap-4">
                    {/* Số thứ tự */}
                    <span className="text-lg font-bold text-gray-500 pt-1">{index + 1}</span>
                    {/* Thông tin chi tiết */}
                    <div className="flex-1 min-w-0">
                        {/* Phần tên và số phiên sạc (căn trái) */}
                        <div className="text-left">
                            <p className="font-semibold break-words">{station.stationName}</p>
                            <p className="text-xs text-gray-400">{station.sessionCount} phiên sạc</p>
                        </div>
                        {/* Phần doanh thu (căn phải) */}
                        <p className="font-bold text-green-400 text-right mt-1">
                            {station.totalRevenue.toLocaleString()} VND
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default DashboardPage;
