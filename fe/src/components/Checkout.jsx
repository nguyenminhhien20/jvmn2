import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  addToCart,
  checkout,
  getMomoPaymentUrl,
} from "../services/orderService";
import { initCartCookie } from "../utils/cartHelper";
import authService from "../services/authService";
import { ChevronLeft, CreditCard, Truck, ShieldCheck, MapPin, User, Mail, Phone, StickyNote } from "lucide-react";

const Checkout = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const product = state?.product;
  const cartItems = state?.items || [];
  const stateTotal = state?.total;

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    fullName: "",
    phone: "",
    address: "",
    province: "",
    district: "",
    ward: "",
    note: "",
  });

  const displayTotal = stateTotal || (product ? product.price : 0);

  if (!product && (!cartItems || cartItems.length === 0)) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50">
        <div className="bg-white p-12 rounded-[2rem] shadow-2xl shadow-slate-200 text-center max-w-md mx-4">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="text-slate-400" size={40} />
          </div>
          <h2 className="text-2xl font-black text-slate-800 mb-4">Giỏ hàng trống!</h2>
          <p className="text-slate-500 mb-8">Có vẻ như bạn chưa chọn sản phẩm nào để thanh toán.</p>
          <button
            onClick={() => navigate("/")}
            className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
          >
            Tiếp tục mua sắm
          </button>
        </div>
      </div>
    );
  }

  const handleOrder = async (e) => {
    e.preventDefault();
    const user = authService.getCurrentUser();

    if (!user) {
      alert("Vui lòng đăng nhập để mua hàng!");
      navigate("/login");
      return;
    }

    setLoading(true);
    try {
      initCartCookie();
      const userId = user.id;

      if (product) {
        await addToCart(product.id, 1);
      }

      const response = await checkout(userId);
      const order = response?.data || response;

      if (!order || !order.id) throw new Error("Lỗi tạo đơn hàng.");

      if (paymentMethod === "ONLINE") {
        const momoResponse = await getMomoPaymentUrl(order.id);
        const payUrl = momoResponse?.data?.payUrl || momoResponse?.payUrl;
        if (payUrl) window.location.href = payUrl;
      } else {
        alert(`🎉 Đặt hàng thành công! Mã đơn: #${order.id}`);
        navigate("/order-history");
      }
    } catch (err) {
      alert(err.message || "Lỗi hệ thống");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20 pt-10 font-sans text-slate-900">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div className="flex items-center gap-4 cursor-pointer group" onClick={() => navigate("/")}>
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-100 group-hover:rotate-6 transition-transform">
              <span className="font-black text-2xl">M</span>
            </div>
            <div>
              <h1 className="text-xl font-black uppercase tracking-tight text-slate-800">Tyuu</h1>
              <div className="flex items-center text-[10px] font-bold text-slate-400 tracking-widest uppercase">
                <ChevronLeft size={12} /> Quay lại cửa hàng
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="flex items-center gap-8 text-xs font-bold text-slate-400">
              <span className="text-indigo-600 border-b-2 border-indigo-600 pb-1">1. Thanh toán</span>
              <span>2. Hoàn tất</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* LEFT: Info */}
          <div className="lg:col-span-7 space-y-8">
            <section className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
              <h2 className="text-lg font-black mb-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center"><User size={16}/></div>
                Thông tin người nhận
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2 relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
                  <input name="email" type="email" placeholder="Email nhận thông báo" required className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all" onChange={handleInputChange} />
                </div>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
                  <input name="fullName" type="text" placeholder="Họ và tên" required className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20" onChange={handleInputChange} />
                </div>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
                  <input name="phone" type="text" placeholder="Số điện thoại" className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20" onChange={handleInputChange} />
                </div>
                <div className="md:col-span-2 relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
                  <input name="address" type="text" placeholder="Địa chỉ giao hàng chi tiết" className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500/20" onChange={handleInputChange} />
                </div>
                <div className="md:col-span-2 relative">
                  <StickyNote className="absolute left-4 top-4 text-slate-400" size={18}/>
                  <textarea name="note" placeholder="Ghi chú về đơn hàng (ví dụ: giao giờ hành chính)..." className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl h-24 outline-none focus:ring-2 focus:ring-indigo-500/20" onChange={handleInputChange}></textarea>
                </div>
              </div>
            </section>

            <section className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
              <h2 className="text-lg font-black mb-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center"><CreditCard size={16}/></div>
                Phương thức thanh toán
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className={`flex flex-col p-5 border-2 rounded-2xl cursor-pointer transition-all ${paymentMethod === "COD" ? "border-indigo-600 bg-indigo-50/30" : "border-slate-100 hover:border-slate-200"}`}>
                  <div className="flex justify-between items-center mb-4">
                    <input type="radio" name="payment" value="COD" checked={paymentMethod === "COD"} onChange={() => setPaymentMethod("COD")} className="accent-indigo-600 w-4 h-4" />
                    <span className="text-xl">💵</span>
                  </div>
                  <span className="font-bold text-sm">Thanh toán khi nhận hàng</span>
                  <span className="text-[10px] text-slate-500 uppercase mt-1">Tiền mặt (COD)</span>
                </label>

                <label className={`flex flex-col p-5 border-2 rounded-2xl cursor-pointer transition-all ${paymentMethod === "ONLINE" ? "border-[#A50064] bg-[#A50064]/5" : "border-slate-100 hover:border-slate-200"}`}>
                  <div className="flex justify-between items-center mb-4">
                    <input type="radio" name="payment" value="ONLINE" checked={paymentMethod === "ONLINE"} onChange={() => setPaymentMethod("ONLINE")} className="accent-[#A50064] w-4 h-4" />
                    <div className="bg-[#A50064] px-2 py-0.5 rounded text-[8px] text-white font-black">MOMO</div>
                  </div>
                  <span className="font-bold text-sm">Ví điện tử MoMo</span>
                  <span className="text-[10px] text-slate-500 uppercase mt-1">Cổng thanh toán Online</span>
                </label>
              </div>
            </section>
          </div>

          {/* RIGHT: Summary */}
          <div className="lg:col-span-5">
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 sticky top-10">
              <h2 className="text-lg font-black mb-6">Đơn hàng của bạn</h2>
              
              <div className="max-h-[350px] overflow-y-auto pr-2 custom-scrollbar mb-6">
                {product && (
                  <div className="flex items-center gap-4 mb-4 bg-slate-50 p-4 rounded-2xl">
                    <div className="w-16 h-16 bg-white rounded-xl border border-slate-100 flex-shrink-0 p-2">
                      <img src={`http://localhost:8810/uploads/${product.image}`} className="w-full h-full object-contain" alt={product.productName} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-xs text-slate-800 truncate">{product.productName}</h4>
                      <p className="text-indigo-600 font-black text-sm mt-1">{product.price?.toLocaleString("vi-VN")}đ</p>
                    </div>
                    <div className="text-xs font-bold text-slate-400 bg-white px-2 py-1 rounded-md">x1</div>
                  </div>
                )}
                {cartItems.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 mb-4 bg-slate-50 p-4 rounded-2xl">
                    <div className="w-16 h-16 bg-white rounded-xl border border-slate-100 flex-shrink-0 p-2">
                      <img src={`http://localhost:8810/uploads/${item.product?.image}`} className="w-full h-full object-contain" alt={item.product?.productName} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-xs text-slate-800 truncate">{item.product?.productName}</h4>
                      <p className="text-indigo-600 font-black text-sm mt-1">{item.product?.price?.toLocaleString("vi-VN")}đ</p>
                    </div>
                    <div className="text-xs font-bold text-slate-400 bg-white px-2 py-1 rounded-md">x{item.quantity}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-dashed border-slate-200">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500 font-medium flex items-center gap-2"><Truck size={14}/> Vận chuyển</span>
                  <span className="text-emerald-600 font-bold uppercase text-[10px]">Miễn phí</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-800 font-black">Tổng thanh toán</span>
                  <span className="text-3xl font-black text-slate-900 tracking-tighter">
                    {displayTotal.toLocaleString("vi-VN")}<span className="text-sm ml-1">đ</span>
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full mt-8 py-5 rounded-2xl font-black text-white shadow-2xl transition-all flex items-center justify-center gap-2 ${
                  loading 
                    ? "bg-slate-300 cursor-not-allowed" 
                    : "bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-1 shadow-indigo-200 active:scale-95"
                }`}
              >
                {loading ? (
                   <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>Thanh Toán <ChevronLeft className="rotate-180" size={18}/></>
                )}
              </button>
              
              <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <ShieldCheck size={14} className="text-emerald-500"/> Thanh toán an toàn 256-bit
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;