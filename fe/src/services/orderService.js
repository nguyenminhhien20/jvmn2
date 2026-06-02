import axiosClient from "./axiosClient";

export const getMyOrders = () => {
    return axiosClient.get("/orders"); 
};

export const addToCart = (productId, quantity) => {
    return axiosClient.post("/cart", null, {
        params: { productId, quantity },
        withCredentials: true 
    });
};

// Chốt đơn hàng dựa trên userId và Cookie cartId tự động gửi kèm
export const checkout = (userId) => {
    return axiosClient.post(`/orders/${userId}`, {}, {
        withCredentials: true 
    });
};

export const getMomoPaymentUrl = (orderId) => {
    return axiosClient.post(`/orders/${orderId}/momo`, {}, {
        withCredentials: true // Nên để cho đồng bộ
    });
};

// ✅ Lấy danh sách đồ trong giỏ hàng hiện tại (Header và CartPage cần hàm này)
export const getCart = () => {
    return axiosClient.get("/cart", { withCredentials: true });
};

// ✅ Xóa 1 sản phẩm khỏi giỏ
export const removeFromCart = (productId) => {
    return axiosClient.delete("/cart", {
        params: { productId },
        withCredentials: true
    });
};

// 🚀 QUAN TRỌNG: Gom tất cả các hàm vào đây để bên ngoài gọi được
const orderService = {
    getMyOrders,
    addToCart,
    checkout,
    getMomoPaymentUrl,
    getCart,        // Đã thêm
    removeFromCart  // Đã thêm
};

export default orderService;