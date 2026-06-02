  import React, { useState } from "react";
  import {
    Mail,
    ArrowLeft,
    ChevronRight,
    CheckCircle,
    Loader2,
  } from "lucide-react";
  import { Link, useNavigate } from "react-router-dom";
  import axiosClient from "../services/axiosClient";

  const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState("idle"); // idle | loading | success | error

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
      e.preventDefault();
      setStatus("loading");

      try {
        await axiosClient.post("/users/forgot-password", {
          email: email,
        });

        // 🔥 lưu email để bước OTP dùng lại
        localStorage.setItem("resetEmail", email);

        setStatus("success");

        // 🔥 delay nhẹ rồi chuyển sang OTP screen
        setTimeout(() => {
          navigate("/verify-otp");
        }, 800);

      } catch (error) {
        console.error("FORGOT PASSWORD ERROR:", error.response?.data || error);
        setStatus("error");
      }
    };

    return (
      <div
        className="min-h-screen w-full flex items-center justify-center relative overflow-hidden font-sans"
        style={{
          background:
            "radial-gradient(at 0% 0%, #0ea5e9 0, transparent 50%), radial-gradient(at 100% 0%, #2563eb 0, transparent 50%), radial-gradient(at 100% 100%, #7dd3fc 0, transparent 50%), radial-gradient(at 0% 100%, #0c4a6e 0, transparent 50%)",
          backgroundColor: "#f8fafc",
        }}
      >
        {/* background */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-sky-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-bounce"></div>

        <div className="relative z-10 w-full max-w-[480px] p-4">
          <div className="backdrop-blur-xl bg-white/80 border border-white/40 rounded-[40px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] p-8 md:p-12">

            {/* HEADER */}
            <div className="flex flex-col items-center text-center mb-10">
              <div className="w-16 h-16 bg-gradient-to-tr from-[#0EA5E9] to-[#2563EB] rounded-2xl flex items-center justify-center shadow-lg mb-6 rotate-3">
                <Mail className="text-white" size={32} />
              </div>

              <h1 className="text-3xl font-extrabold text-slate-900">
                Khôi phục mật khẩu
              </h1>

              <p className="mt-3 text-slate-500">
                Nhập email để nhận mã OTP
              </p>
            </div>

            {status !== "success" ? (
              <form onSubmit={handleSubmit} className="space-y-6">

                {/* EMAIL */}
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase ml-2 mb-2 block">
                    Email
                  </label>

                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@gmail.com"
                    className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>

                {/* ERROR */}
                {status === "error" && (
                  <p className="text-red-500 text-sm text-center">
                    ❌ Gửi OTP thất bại
                  </p>
                )}

                {/* BUTTON */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-black text-white py-4 rounded-xl font-bold flex justify-center items-center gap-2 hover:bg-gray-800"
                >
                  {status === "loading" ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    <>
                      Gửi OTP <ChevronRight size={18} />
                    </>
                  )}
                </button>

                {/* BACK */}
                <div className="text-center">
                  <Link to="/login" className="text-blue-500 text-sm">
                    <ArrowLeft size={16} className="inline" /> Quay lại
                  </Link>
                </div>
              </form>
            ) : (
              <div className="text-center">
                <CheckCircle className="text-green-500 mx-auto mb-4" size={50} />
                <h2 className="text-xl font-bold mb-2">Đã gửi OTP!</h2>
                <p className="text-gray-500">
                  Chuyển sang xác thực OTP...
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  export default ForgotPassword;