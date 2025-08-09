import axios from 'axios';

// Tạo một instance của axios.
// Bạn có thể tái sử dụng instance này từ một file cấu hình chung.
const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL, // Lấy URL từ biến môi trường
});

// TODO: Thêm logic để đính kèm token xác thực vào mỗi request khi có hệ thống đăng nhập
// apiClient.interceptors.request.use(config => {
//     const token = localStorage.getItem('authToken');
//     if (token) {
//         config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
// });


/**
 * Lấy danh sách tất cả các trạm sạc cho admin, có thể lọc theo trạng thái.
 * @param {string} status - Trạng thái cần lọc ('Pending', 'Approved', 'Rejected') hoặc chuỗi rỗng.
 * @returns {Promise<Array>} - Danh sách các trạm sạc.
 */
export const getStationsForAdmin = async (status = '') => {
    try {
        const response = await apiClient.get('/admin/stations', {
            params: {
                // Chỉ thêm query param `status` nếu nó có giá trị
                ...(status && { status })
            }
        });
        return response.data;
    } catch (error) {
        console.error('Lỗi khi tải danh sách trạm sạc cho admin:', error.response || error);
        throw error;
    }
};

/**
 * Cập nhật trạng thái phê duyệt cho một trạm sạc.
 * @param {number} id - ID của trạm sạc.
 * @param {string} newStatus - Trạng thái mới ('Approved' hoặc 'Rejected').
 * @returns {Promise<any>}
 */
export const updateStationStatus = async (id, newStatus) => {
    try {
        const response = await apiClient.put(`/admin/stations/${id}/status`, {
            newStatus: newStatus,
            // bạn có thể thêm rejectionReason ở đây nếu cần
        });
        return response.data;
    } catch (error) {
        console.error(`Lỗi khi cập nhật trạng thái cho trạm ${id}:`, error.response || error);
        throw error;
    }
};
