import React, { useState } from "react";
import axiosClient from "../services/axiosClient";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const email = localStorage.getItem("resetEmail");

  const handleReset = async (e) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Không tìm thấy email, vui lòng làm lại từ đầu!");
      return;
    }

    if (password.length < 6) {
      setError("Mật khẩu phải từ 6 ký tự trở lên");
      return;
    }

    setLoading(true);

    try {
      await axiosClient.post("/users/reset-password", {
        email,
        newPassword: password
      });

      localStorage.removeItem("resetEmail"); // 🔥 clear flow

      alert("Đổi mật khẩu thành công!");
      navigate("/login");

    } catch (err) {
      setError(err.response?.data?.error || "Lỗi đổi mật khẩu");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form
        onSubmit={handleReset}
        className="bg-white p-6 rounded-xl shadow-md w-[350px]"
      >

        <h2 className="text-xl font-bold mb-4 text-center">
          Đặt lại mật khẩu
        </h2>

        {/* EMAIL DISPLAY */}
        <p className="text-xs text-gray-500 mb-3 text-center">
          {email}
        </p>

        <input
          className="w-full border p-2 mb-3 rounded"
          type="password"
          placeholder="Mật khẩu mới"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <p className="text-red-500 text-sm mb-2 text-center">
            {error}
          </p>
        )}

        <button
          disabled={loading}
          className="w-full bg-green-500 text-white p-2 rounded"
        >
          {loading ? "Đang xử lý..." : "Đổi mật khẩu"}
        </button>

      </form>

    </div>
  );
};

export default ResetPassword;