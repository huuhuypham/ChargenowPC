import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getStationById } from '../services/stationService';
import { 
    Zap, 
    CheckCircle2, 
    XCircle, 
    Clock, 
    LayoutGrid, 
    List, 
    ArrowLeft 
} from 'lucide-react';

// --- Component chính ---
const StationDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [station, setStation] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [viewMode, setViewMode] = useState('grid');

    useEffect(() => {
        const fetchStationDetails = async () => {
            try {
                setLoading(true);
                const data = await getStationById(id);
                setStation(data);
            } catch (err) {
                setError('Không thể tải thông tin chi tiết của trạm.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchStationDetails();
    }, [id]);

    const summary = station ? {
        total: station.connectors.length,
        charging: station.connectors.filter(c => c.status === 'Charging').length,
        available: station.connectors.filter(c => c.status === 'Available').length,
        reserved: station.connectors.filter(c => c.status === 'Reserved').length,
        unavailable: station.connectors.filter(c => c.status === 'Unavailable' || c.status === 'Unknown').length,
    } : {};

    if (loading) return <div className="p-6 text-center bg-gray-900 min-h-screen text-white">Đang tải...</div>;
    if (error) return <div className="p-6 text-center bg-gray-900 min-h-screen text-red-500">{error}</div>;
    if (!station) return <div className="p-6 text-center bg-gray-900 min-h-screen text-white">Không tìm thấy trạm.</div>;

    return (
        <div className="bg-gray-900 min-h-screen text-white p-4 sm:p-6 md:p-8">
            <div className="max-w-7xl mx-auto">
                <header className="mb-8">
                    <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-white mb-4">
                        <ArrowLeft className="w-5 h-5" />
                        Quay lại
                    </button>
                    <h1 className="text-3xl sm:text-4xl font-bold">{station.name}</h1>
                    <p className="text-gray-400 mt-1">{station.address}</p>
                </header>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-8">
                    <SummaryCard title="Tổng cộng" value={summary.total} />
                    <SummaryCard title="Đang sạc" value={summary.charging} icon={<Zap />} color="blue" />
                    <SummaryCard title="Còn trống" value={summary.available} icon={<CheckCircle2 />} color="green" />
                    <SummaryCard title="Đã đặt" value={summary.reserved} icon={<Clock />} color="purple" />
                    <SummaryCard title="Lỗi/Bảo trì" value={summary.unavailable} icon={<XCircle />} color="red" />
                </div>

                <div className="flex justify-end mb-4">
                    <div className="flex items-center bg-gray-800 rounded-lg p-1">
                        <button onClick={() => setViewMode('grid')} className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-700'}`}>
                            <LayoutGrid className="w-5 h-5" />
                        </button>
                        <button onClick={() => setViewMode('list')} className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-700'}`}>
                            <List className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {viewMode === 'grid' ? <GridView connectors={station.connectors} /> : <ListView connectors={station.connectors} />}
            </div>
        </div>
    );
};

// --- Các component con ---

const SummaryCard = ({ title, value, icon = null, color = 'gray' }) => {
    const colorClasses = {
        blue: 'border-blue-500 text-blue-400',
        green: 'border-green-500 text-green-400',
        purple: 'border-purple-500 text-purple-400',
        red: 'border-red-500 text-red-400',
        gray: 'border-gray-600'
    };
    return (
        <div className={`bg-gray-800 p-4 rounded-lg border-l-4 ${colorClasses[color]}`}>
            <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">{title}</p>
                {icon && React.cloneElement(icon, { className: 'w-6 h-6' })}
            </div>
            <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
    );
};

const GridView = ({ connectors }) => {
    const getStatusClasses = (status) => {
        switch (status) {
            case 'Available': return 'bg-green-500/20 border-green-500 text-green-300';
            case 'Charging': return 'bg-blue-500/20 border-blue-500 text-blue-300 animate-pulse';
            case 'Reserved': return 'bg-purple-500/20 border-purple-500 text-purple-300';
            default: return 'bg-red-500/20 border-red-500 text-red-300';
        }
    };

    // Tạo một bản sao và sắp xếp theo ID trước khi render
    const sortedConnectors = [...connectors].sort((a, b) => a.id - b.id);

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4" style={{ gridAutoRows: '1fr' }}>
            {sortedConnectors.map(connector => (
                <div key={connector.id} className={`flex flex-col justify-between p-4 rounded-lg border-2 h-full ${getStatusClasses(connector.status)}`}>
                    <div className="flex justify-between items-center w-full mb-2">
                        <Zap className="w-5 h-5" />
                        <span className="text-xs font-mono bg-black/20 px-1.5 py-0.5 rounded">ID:{connector.id}</span>
                    </div>
                    <div className="text-center">
                        <span className="font-bold text-xl block leading-tight">{connector.connectorType}</span>
                    </div>
                </div>
            ))}
        </div>
    );
};

const ListView = ({ connectors }) => {
     const getStatusDotClasses = (status) => {
        switch (status) {
            case 'Available': return 'bg-green-500';
            case 'Charging': return 'bg-blue-500 animate-pulse';
            case 'Reserved': return 'bg-purple-500';
            default: return 'bg-red-500';
        }
    };

    // Sắp xếp theo ID để đảm bảo tính nhất quán
    const sortedConnectors = [...connectors].sort((a, b) => a.id - b.id);

    return (
        <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <table className="w-full text-left">
                <thead className="bg-gray-700">
                    <tr>
                        <th className="p-4 font-semibold">ID</th>
                        <th className="p-4 font-semibold">Trạng thái</th>
                        <th className="p-4 font-semibold">Loại cổng</th>
                        <th className="p-4 font-semibold">Công suất tối đa</th>
                    </tr>
                </thead>
                <tbody>
                    {sortedConnectors.map(connector => (
                        <tr key={connector.id} className="border-b border-gray-700">
                            <td className="p-4 font-mono text-gray-400">{connector.id}</td>
                            <td className="p-4">
                                <div className="flex items-center gap-2">
                                    <span className={`w-3 h-3 rounded-full ${getStatusDotClasses(connector.status)}`}></span>
                                    <span>{connector.status}</span>
                                </div>
                            </td>
                            <td className="p-4 font-medium">{connector.connectorType}</td>
                            <td className="p-4">{connector.maxPowerKW} kW</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default StationDetailPage;
