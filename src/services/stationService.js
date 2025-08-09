import axios from 'axios';

// Tạo một instance của axios.
// QUAN TRỌNG: Bỏ header 'Content-Type' mặc định ở đây.
// Axios sẽ tự động đặt header phù hợp cho từng request.
const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL, // Lấy URL từ biến môi trường
});

// --- CÁC HÀM GET (Không thay đổi) ---
// Với các request này, axios sẽ không cần Content-Type hoặc sẽ mặc định đúng.

export const getAllStations = async () => {
    try {
        const response = await apiClient.get('/charging-stations');
        return response.data;
    } catch (error) {
        console.error('Error fetching all stations:', error.response || error);
        throw error;
    }
};

export const getStationById = async (id) => {
    try {
        const response = await apiClient.get(`/charging-stations/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching station with id ${id}:`, error.response || error);
        throw error;
    }
};

export const getStationsByUserId = async (userId) => {
    try {
        const response = await apiClient.get(`/charging-stations/by-user/${userId}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching stations for user ${userId}:`, error.response || error);
        throw error;
    }
};

export const getConnectorsByStationId = async (stationId) => {
    try {
        const response = await apiClient.get(`/charging-stations/${stationId}/connectors`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching connectors for station ${stationId}:`, error.response || error);
        throw error;
    }
};


// --- HÀM CREATE (Đã sửa) ---
/**
 * Tạo một trạm sạc mới bằng cách gửi FormData.
 * @param {FormData} formData - Đối tượng FormData chứa tất cả thông tin trạm, bao gồm cả file.
 */
export const createStation = async (formData) => {
    try {
        // Khi truyền trực tiếp một đối tượng FormData, axios sẽ tự động:
        // 1. Đặt Content-Type là 'multipart/form-data'.
        // 2. Tạo và đính kèm một 'boundary' string cần thiết.
        // KHÔNG cần thêm bất kỳ header nào ở đây.
        const response = await apiClient.post('/charging-stations', formData);
        return response.data;
    } catch (error) {
        // Ném lỗi ra để component có thể bắt và hiển thị cho người dùng.
        console.error('Error creating station:', error.response || error);
        throw error;
    }
};

// Bạn có thể thêm các hàm khác như update, delete ở đây.
// Ví dụ:
// export const updateStation = async (id, updateData) => {
//     // Nếu updateData là object JSON, axios sẽ tự đặt Content-Type là 'application/json'
//     const response = await apiClient.put(`/charging-stations/${id}`, updateData);
//     return response.data;
// }
