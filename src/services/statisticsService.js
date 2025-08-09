import axios from 'axios';

// Tạo một instance của axios với cấu hình cơ bản
const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL, // Lấy URL từ file .env
    headers: {
        'Content-Type': 'application/json',
    },
});

/**
 * Lấy các thông số thống kê tổng quan.
 */
export const getGlobalStats = async () => {
    try {
        const response = await apiClient.get('/statistics/global');
        return response.data;
    } catch (error) {
        console.error('Error fetching global stats:', error);
        throw error;
    }
};

/**
 * Lấy dữ liệu doanh thu theo thời gian.
 * @param {number} days - Số ngày gần nhất cần thống kê.
 */
export const getRevenueOverTime = async (days = 30) => {
    try {
        const response = await apiClient.get(`/statistics/revenue-over-time?days=${days}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching revenue data:', error);
        throw error;
    }
};

/**
 * Lấy danh sách các trạm sạc có doanh thu cao nhất.
 * @param {number} count - Số lượng trạm cần lấy.
 */
export const getTopStations = async (count = 5) => {
    try {
        const response = await apiClient.get(`/statistics/top-stations?count=${count}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching top stations:', error);
        throw error;
    }
};
