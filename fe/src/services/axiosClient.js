  import axios from "axios";

  const axiosClient = axios.create({
    // Vite sẽ hiểu và chuyển hướng /api này sang 8900
    baseURL: "/api", 
    withCredentials: true,
  });

  // Gắn token nếu có (Giữ nguyên logic cũ của bạn)
  axiosClient.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  // Trả về data luôn (Giữ nguyên logic cũ)
  axiosClient.interceptors.response.use(
    (response) => response.data,
    (error) => {
      // Log chi tiết hơn để bạn dễ debug
      const status = error.response?.status;
      const message = error.response?.data?.message || error.message;
      console.error(`[API ERROR ${status}]:`, message);
      return Promise.reject(error);
    }
  );

  export default axiosClient;