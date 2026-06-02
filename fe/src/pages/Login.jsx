import React, { useState, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useGoogleLogin } from "@react-oauth/google";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, LogIn } from "lucide-react";
import authService from "../services/authService";

const Login = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // =========================
  // LOGIN NORMAL
  // =========================
  const handleLogin = async (e) => {
    e.preventDefault();
    if (isLoading) return;

    setIsLoading(true);
    setError("");

    try {
      const res = await authService.login(userName, password);

      const data = res?.data;

      if (data?.id || data?.status === "success") {
        // lưu user
        localStorage.setItem("user", JSON.stringify(data));

        navigate("/");
        window.location.reload();
      } else {
        setError("Đăng nhập thất bại!");
      }

    } catch (err) {
      console.error("Login Error:", err);
      setError("Tài khoản hoặc mật khẩu không chính xác.");
    } finally {
      setIsLoading(false);
    }
  };

  // =========================
  // GOOGLE LOGIN
  // =========================
  const handleGoogleSuccess = useCallback(async (tokenResponse) => {
    setIsLoading(true);
    setError("");

    try {
      const res = await authService.loginWithGoogle(tokenResponse.access_token);

      const data = res?.data;

      if (data) {
        localStorage.setItem("user", JSON.stringify(data));

        navigate("/");
        window.location.reload();
      } else {
        setError("Google login thất bại!");
      }

    } catch (err) {
      console.error("Google Auth Error:", err);
      setError("Hệ thống không thể xác thực tài khoản Google này.");
    } finally {
      setIsLoading(false);
    }
  }, [navigate]);

  const googleLogin = useGoogleLogin({
    onSuccess: handleGoogleSuccess,
    onError: () => {
      setError("Đăng nhập Google thất bại.");
      setIsLoading(false);
    },
    flow: "implicit",
  });

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#f0f4f8]">

      {/* Background */}
      <div className="absolute top-[10%] left-[15%] w-[300px] h-[300px] bg-sky-300/40 rounded-full blur-[80px] animate-pulse"></div>
      <div className="absolute bottom-[15%] right-[10%] w-[400px] h-[400px] bg-rose-200/50 rounded-full blur-[100px]"></div>
      <div className="absolute top-[40%] right-[20%] w-[250px] h-[250px] bg-purple-200/40 rounded-full blur-[90px]"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-[420px] px-4"
      >
        <div className="bg-white/70 backdrop-blur-2xl p-8 md:p-10 rounded-[3rem] border border-white/50 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.05)]">

          {/* HEADER */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center p-3 mb-4 rounded-2xl bg-gradient-to-tr from-sky-400 to-rose-400 shadow-md">
              <LogIn className="text-white w-6 h-6" />
            </div>
            <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
              Đăng Nhập
            </h1>
            <p className="text-slate-500 mt-2 text-sm font-medium">
              Xác thực danh tính để vào hệ thống
            </p>
          </div>

          {/* ERROR */}
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-6 p-3 bg-red-50 border border-red-100 rounded-xl text-red-500 text-xs text-center font-semibold"
            >
              {error}
            </motion.div>
          )}

          {/* FORM */}
          <form onSubmit={handleLogin} className="space-y-4">

            {/* USERNAME */}
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-sky-500 transition-colors" />

              <input
                type="text"
                autoComplete="username"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                required
                className="w-full bg-white/50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-sky-300 focus:ring-4 focus:ring-sky-500/5 transition-all text-slate-700"
                placeholder="Tên đăng nhập"
              />
            </div>

            {/* PASSWORD */}
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-sky-500 transition-colors" />

              <input
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-white/50 border border-slate-100 rounded-2xl py-4 pl-12 pr-12 outline-none focus:border-sky-300 focus:ring-4 focus:ring-sky-500/5 transition-all text-slate-700"
                placeholder="Mật khẩu"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-sky-500"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* FORGOT */}
            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-xs text-slate-400 hover:text-sky-500">
                Quên mật khẩu?
              </Link>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-sky-400 via-indigo-400 to-rose-400 text-white font-bold disabled:opacity-50"
            >
              {isLoading ? "Đang xác thực..." : "Đăng nhập"}
            </button>
          </form>

          {/* GOOGLE */}
          <button
            type="button"
            onClick={() => !isLoading && googleLogin()}
            className="w-full mt-6 py-4 rounded-2xl border bg-white hover:bg-slate-50"
          >
            Đăng nhập với Google
          </button>

          {/* REGISTER */}
          <div className="mt-8 text-center text-sm">
            <span className="text-slate-400">Chưa có tài khoản? </span>
            <Link to="/register" className="text-sky-500 font-bold">
              Đăng ký
            </Link>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default Login;