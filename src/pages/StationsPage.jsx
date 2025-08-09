




// import React, { useState, useEffect } from 'react';
// import { getAllStations } from '../services/stationService'; // Import service

// const StationsPage = () => {
//     const [stations, setStations] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);

//     useEffect(() => {
//         // Định nghĩa một hàm async bên trong useEffect để gọi API
//         const fetchStations = async () => {
//             try {
//                 setLoading(true); // Bắt đầu loading
//                 const data = await getAllStations();
//                 setStations(data);
//                 setError(null); // Xóa lỗi nếu thành công
//             } catch (err) {
//                 setError('Failed to fetch charging stations. Please try again later.');
//                 console.error(err);
//             } finally {
//                 setLoading(false); // Kết thúc loading dù thành công hay thất bại
//             }
//         };

//         fetchStations();
//     }, []); // Mảng rỗng đảm bảo useEffect chỉ chạy một lần khi component mount

//     // Giao diện hiển thị dựa trên trạng thái
//     if (loading) {
//         return <div className="text-center p-10">Loading stations...</div>;
//     }

//     if (error) {
//         return <div className="text-center p-10 text-red-500">{error}</div>;
//     }

//     return (
//         <div className="container mx-auto p-4">
//             <h1 className="text-3xl font-bold mb-6">Charging Stations</h1>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {stations.map((station) => (
//                     <div key={station.id} className="bg-white rounded-lg shadow p-6">
//                         <h2 className="text-xl font-semibold mb-2">{station.name}</h2>
//                         <p className="text-gray-600 mb-4">{station.address}</p>
//                         <div className="border-t pt-4">
//                             <h3 className="font-bold mb-2">Connectors:</h3>
//                             <ul>
//                                 {station.connectors.map((connector) => (
//                                     <li key={connector.id} className="flex justify-between">
//                                         <span>{connector.connectorType} ({connector.maxPowerKW}kW)</span>
//                                         <span 
//                                             className={`px-2 py-1 text-xs rounded-full ${
//                                                 connector.status === 'Available' ? 'bg-green-200 text-green-800' : 'bg-yellow-200 text-yellow-800'
//                                             }`}
//                                         >
//                                             {connector.status}
//                                         </span>
//                                     </li>
//                                 ))}
//                             </ul>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default StationsPage;


import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStationsByUserId } from '../services/stationService';

const StationsPage = () => {
    const [stations, setStations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    // Giả sử bạn lấy userId của người dùng đang đăng nhập
    // Tạm thời hardcode là 1 để test
    const userId = 1; 

    useEffect(() => {
        const fetchUserStations = async () => {
            try {
                setLoading(true);
                const data = await getStationsByUserId(userId);
                setStations(data);
            } catch (err) {
                setError('Không thể tải danh sách trạm sạc.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchUserStations();
    }, [userId]); // Chạy lại khi userId thay đổi

    const handleRowClick = (stationId) => {
    // Điều hướng đến trang chi tiết của trạm sạc
    navigate(`/stations/${stationId}`); // <-- Chỉnh lại URL nếu cần
};

    if (loading) return <div className="p-6 text-center">Đang tải...</div>;
    if (error) return <div className="p-6 text-center text-red-500">{error}</div>;

    return (
        <div className="p-4 sm:p-6 md:p-8 bg-gray-900 min-h-screen text-white">
            <h1 className="text-2xl sm:text-3xl font-bold mb-6">Các trạm sạc của tôi</h1>
            
            <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-700">
                            <tr>
                                <th className="p-4 font-semibold">Tên trạm</th>
                                <th className="p-4 font-semibold">Địa chỉ</th>
                                <th className="p-4 font-semibold text-center">Trạng thái duyệt</th>
                                <th className="p-4 font-semibold text-center">Cổng sạc (Trống/Tổng)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stations.map((station) => (
                                <tr 
                                    key={station.id} 
                                    className="border-b border-gray-700 hover:bg-gray-700 cursor-pointer transition-colors duration-200"
                                    onClick={() => handleRowClick(station.id)}
                                >
                                    <td className="p-4 font-medium">{station.name}</td>
                                    <td className="p-4 text-gray-400">{station.address}</td>
                                    <td className="p-4 text-center">
                                        <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                                            station.approvalStatus === 'Approved' ? 'bg-green-500 text-white' : 
                                            station.approvalStatus === 'Pending' ? 'bg-yellow-500 text-black' : 'bg-red-500 text-white'
                                        }`}>
                                            {station.approvalStatus}
                                        </span>
                                    </td>
                                    <td className="p-4 text-center font-mono">
                                        <span className="text-green-400 font-bold">{station.availableConnectors}</span>
                                        <span className="text-gray-500"> / </span>
                                        <span>{station.totalConnectors}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 {stations.length === 0 && (
                    <p className="p-6 text-center text-gray-400">Bạn chưa sở hữu trạm sạc nào.</p>
                )}
            </div>
        </div>
    );
};

export default StationsPage;
