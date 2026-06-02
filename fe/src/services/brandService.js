import axiosClient from "./axiosClient";

const brandService = {
  getAll: async () => {
    return await axiosClient.get("/brands");
  }
};

export default brandService;