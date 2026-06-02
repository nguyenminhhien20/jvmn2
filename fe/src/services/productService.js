import axiosClient from "./axiosClient";

const productService = {
  // 1. Lấy tất cả (đã sửa format phân trang)
  getAll: async () => {
    const res = await axiosClient.get("/products");
    return res?.content || res || []; 
  },

  // 2. Lấy chi tiết
  getById: async (id) => {
    return await axiosClient.get(`/products/${id}`);
  },

  // 3. THIẾU: Lấy sản phẩm theo danh mục
  getByCategory: async (categoryId) => {
    const res = await axiosClient.get(`/products/category/${categoryId}`);
    return res || [];
  }
};

export default productService;