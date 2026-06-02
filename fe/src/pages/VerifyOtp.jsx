import React, { useState } from "react";
import axiosClient from "../services/axiosClient";
import { useNavigate } from "react-router-dom";
import { Mail, ShieldCheck, Loader2 } from "lucide-react";

const VerifyOtp = () => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const email = localStorage.getItem("resetEmail");

  const handleVerify = async (e) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Không tìm thấy email, vui lòng quay lại bước trước!");
      return;
    }

    if (!otp || otp.length !== 6) {
      setError("OTP phải gồm 6 chữ số");
      return;
    }

    setLoading(true);

    try {
      await axiosClient.post("/users/verify-otp", {
        email: email,
        otp: otp
      });

      navigate("/reset-password", { state: { email } });

    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "OTP không đúng hoặc đã hết hạn");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-100 via-white to-blue-100 px-4">

      <div className="w-full max-w-md bg-white/80 backdrop-blur-xl shadow-xl rounded-3xl p-8 border border-white/40">

        {/* ICON */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center shadow-md">
            <ShieldCheck className="text-white" />
          </div>

          <h2 className="text-2xl font-bold mt-3">Xác thực OTP</h2>
          <p className="text-gray-500 text-sm text-center mt-1">
            Nhập mã OTP đã gửi đến email
          </p>

          <p className="text-xs text-blue-500 mt-1">{email}</p>
        </div>

        {/* FORM */}
        <form onSubmit={handleVerify} className="space-y-4">

          {/* OTP INPUT */}
          <div>
            <label className="text-xs font-semibold text-gray-500">
              Mã OTP (6 chữ số)
            </label>

            <input
              className="w-full border rounded-xl p-3 mt-1 text-center tracking-[10px] text-lg font-bold focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="------"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            />
          </div>

          {/* ERROR */}
          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                Đang xác thực...
              </>
            ) : (
              "Xác nhận OTP"
            )}
          </button>
        </form>

      </div>
    </div>
  );
};

export default VerifyOtp;