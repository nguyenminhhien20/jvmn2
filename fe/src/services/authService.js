import axiosClient from "./axiosClient";

// =====================
// LOGIN
// =====================
const login = async (userName, userPassword) => {
  const response = await axiosClient.post("/users/login", {
    userName,
    userPassword,
  });

  if (response.status === "success" || response.id) {
    localStorage.setItem("user", JSON.stringify(response));
  }

  return response;
};

// =====================
// LOGOUT
// =====================
const logout = () => {
  localStorage.removeItem("user");
  window.location.href = "/login";
};

// =====================
// GET CURRENT USER
// =====================
const getCurrentUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

// =====================
// REGISTER
// =====================
const register = async (userData) => {
  return await axiosClient.post("/users/registration", userData);
};

// =====================
// FORGOT PASSWORD (SEND OTP)
// =====================
const forgotPassword = async (email) => {
  return await axiosClient.post("/users/forgot-password", {
    email,
  });
};

// =====================
// VERIFY OTP
// =====================
const verifyOtp = async (email, otp) => {
  return await axiosClient.post("/users/verify-otp", {
    email,
    otp,
  });
};

// =====================
// RESET PASSWORD
// =====================
const resetPassword = async (email, otp, newPassword) => {
  return await axiosClient.post("/users/reset-password", {
    email,
    otp,
    newPassword,
  });
};

// =====================
// EXPORT
// =====================
const authService = {
  login,
  logout,
  getCurrentUser,
  register,
  forgotPassword,
  verifyOtp,
  resetPassword,
};

export default authService;