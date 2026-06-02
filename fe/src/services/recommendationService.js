import axiosClient from "./axiosClient";

const recommendationService = {
  // Lấy đánh giá theo tên sản phẩm
  getReviewsByProduct: async (productName) => {
    return await axiosClient.get(`/recommendations?name=${productName}`);
  },

  // Lưu đánh giá mới (Sếp sửa lại URL khớp với Backend mình vừa đổi)
  saveReview: async (userId, productId, rating, comment) => {
    return await axiosClient.post(
      `/recommendations/user/${userId}/product/${productId}?rating=${rating}&comment=${comment}`
    );
  }
};

export default recommendationService;