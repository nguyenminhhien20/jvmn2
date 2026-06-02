import axiosClient from "./axiosClient";

const categoryService = {
  getAll: async () => {
    return await axiosClient.get("/categories");
  }
};

export default categoryService;