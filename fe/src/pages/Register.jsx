import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { UserPlus, User, Lock, Mail, Eye, EyeOff, ArrowRight } from "lucide-react";
import authService from "../services/authService";

const Register = () => {
  const [formData, setFormData] = useState({
    userName: "",
    userPassword: "",
    userEmail: "",   // ✅ FIX QUAN TRỌNG
    active: 1
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (isLoading) return;

    setIsLoading(true);
    setError("");

    try {
      await authService.register(formData);
      navigate("/login");
    } catch (err) {
      console.error("Register Error:", err);
      setError(err.response?.data || "Đăng ký thất bại");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#f0f4f8]">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-[420px] px-4"
      >
        <div className="bg-white/70 backdrop-blur-2xl p-8 rounded-[3rem] border">

          {/* HEADER */}
          <div className="text-center mb-8">
            <UserPlus className="mx-auto mb-3 text-indigo-500" />
            <h1 className="text-3xl font-bold">Tạo tài khoản</h1>
          </div>

          {error && (
            <p className="text-red-500 text-center mb-4">{error}</p>
          )}

          <form onSubmit={handleRegister} className="space-y-4">

            {/* USERNAME */}
            <div className="relative">
              <User className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Username"
                value={formData.userName}
                onChange={(e) =>
                  setFormData({ ...formData, userName: e.target.value })
                }
                className="w-full pl-10 p-3 border rounded-xl"
                required
              />
            </div>

            {/* EMAIL - FIX QUAN TRỌNG */}
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" />
              <input
                type="email"
                placeholder="Email"
                value={formData.userEmail}
                onChange={(e) =>
                  setFormData({ ...formData, userEmail: e.target.value })
                }
                className="w-full pl-10 p-3 border rounded-xl"
                required
              />
            </div>

            {/* PASSWORD */}
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={formData.userPassword}
                onChange={(e) =>
                  setFormData({ ...formData, userPassword: e.target.value })
                }
                className="w-full pl-10 pr-10 p-3 border rounded-xl"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-indigo-500 text-white p-3 rounded-xl"
            >
              {isLoading ? "Đang đăng ký..." : "Đăng ký"}
            </button>
          </form>

          <div className="text-center mt-5">
            <Link to="/login" className="text-indigo-500">
              Đã có tài khoản?
            </Link>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default Register;