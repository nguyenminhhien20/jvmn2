import React, { useEffect, useState } from 'react';
import { 
  X, ShoppingBag, Minus, Plus, 
  ChevronLeft, ShieldCheck, Truck, RefreshCcw, CreditCard 
} from 'lucide-react';
import { getCart, removeFromCart } from '../services/orderService';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ✅ Lấy dữ liệu giỏ hàng từ API
  const fetchCart = async () => {
    try {
      const res = await getCart();
      const actualData = Array.isArray(res) ? res : (res.data || []);
      setCartItems(actualData);
    } catch (err) {
      console.error("Lỗi lấy giỏ hàng:", err);
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCart(); }, []);

  // ✅ Xóa sản phẩm khỏi giỏ
  const handleRemove = async (id) => {
    if (window.confirm("Loại bỏ sản phẩm này khỏi giỏ hàng?")) {
      try {
        await removeFromCart(id);
        fetchCart(); // Load lại dữ liệu sau khi xóa
      } catch (err) {
        alert("Không thể xóa sản phẩm. Vui lòng thử lại!");
      }
    }
  };

  // ✅ Tính tổng tiền
  const totalPrice = cartItems.reduce((sum, item) => {
    const price = item.product?.price || 0;
    return sum + (price * item.quantity);
  }, 0);

  // ✅ Hàm điều hướng sang Checkout (Quan trọng nhất)
  const goToCheckout = () => {
    if (cartItems.length === 0) return;
    
    // Truyền dữ liệu sang trang Checkout để bên đó có thông tin hiển thị ngay lập tức
    navigate('/checkout', { 
      state: { 
        items: cartItems, 
        total: totalPrice 
      } 
    });
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-[3px] border-slate-100 border-t-indigo-600 rounded-full animate-spin"></div>
        <span className="text-[10px] font-black tracking-[0.3em] text-slate-400 uppercase">Đang tải giỏ hàng</span>
      </div>
    </div>
  );

  return (
    <div className="bg-[#fcfcfc] min-h-screen pt-28 pb-20">
      <div className="container mx-auto px-6 lg:px-16 max-w-7xl">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 text-indigo-600 font-bold text-[10px] tracking-[0.4em] uppercase mb-4">
               <div className="w-8 h-[1px] bg-indigo-600"></div>
               <span>Lựa chọn của bạn</span>
            </div>
            <h1 className="text-5xl font-black text-slate-900 tracking-tighter">
              GIỎ HÀNG <span className="font-light text-slate-300">/ {cartItems.length} Món</span>
            </h1>
          </div>
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-all font-bold text-xs group"
          >
            <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform"/> QUAY LẠI MUA SẮM
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-[40px] p-24 text-center border border-slate-100 shadow-sm">
             <ShoppingBag size={48} className="mx-auto text-slate-200 mb-6" strokeWidth={1} />
             <h2 className="text-xl font-bold text-slate-800 mb-8">Giỏ hàng của bạn đang trống.</h2>
             <button onClick={() => navigate('/')} className="bg-slate-900 text-white px-10 py-4 rounded-full font-bold hover:bg-indigo-600 transition-all shadow-xl">
               KHÁM PHÁ NGAY
             </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* --- LEFT: PRODUCTS LIST --- */}
            <div className="lg:col-span-8 space-y-12">
              {cartItems.map((item) => (
                <div key={item.product?.id} className="group flex flex-col md:flex-row gap-10 pb-12 border-b border-slate-100 last:border-0 relative">
                  {/* Image Block */}
                  <div className="w-full md:w-52 h-64 bg-white rounded-3xl overflow-hidden flex-shrink-0 shadow-sm group-hover:shadow-xl group-hover:shadow-slate-200/50 transition-all duration-500">
                    <img 
                      src={`http://localhost:8810/uploads/${item.product?.image}`} 
                      className="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-700" 
                      alt={item.product?.productName} 
                    />
                  </div>

                  {/* Details Block */}
                  <div className="flex flex-col justify-between flex-1 py-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest block mb-2">Sản phẩm chính hãng</span>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2 leading-tight">{item.product?.productName}</h3>
                        <p className="text-slate-400 text-sm">Đơn giá: {item.product?.price?.toLocaleString()}đ</p>
                      </div>
                      <button 
                        onClick={() => handleRemove(item.product?.id)}
                        className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm text-slate-300 hover:text-rose-500 hover:shadow-md transition-all"
                      >
                        <X size={18} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-8">
                       <div className="flex items-center bg-white border border-slate-100 rounded-full p-1 shadow-sm">
                          <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-indigo-600 transition-colors"><Minus size={14}/></button>
                          <span className="w-12 text-center font-black text-slate-800">{item.quantity}</span>
                          <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-indigo-600 transition-colors"><Plus size={14}/></button>
                       </div>
                       <p className="text-2xl font-black text-slate-900 tracking-tight">
                         {(item.product?.price * item.quantity).toLocaleString()}đ
                       </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Service Badges */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-10">
                 <ServiceItem icon={<Truck size={20}/>} title="Express Shipping" desc="Giao hàng 2h" />
                 <ServiceItem icon={<ShieldCheck size={20}/>} title="Authentic" desc="Bảo hành 100%" />
                 <ServiceItem icon={<RefreshCcw size={20}/>} title="Easy Return" desc="30 ngày đổi trả" />
                 <ServiceItem icon={<CreditCard size={20}/>} title="Secure Payment" desc="Bảo mật quốc tế" />
              </div>
            </div>

            {/* --- RIGHT: SIDEBAR SUMMARY --- */}
            <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
              <div className="bg-white rounded-[40px] p-10 border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] relative">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-10">Tóm tắt đơn hàng</h3>
                
                <div className="space-y-6 mb-10">
                  <div className="flex justify-between items-center text-slate-500 font-bold text-sm">
                    <span>Tạm tính</span>
                    <span className="text-slate-900">{totalPrice.toLocaleString()}đ</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-500 font-bold text-sm">
                    <span>Phí vận chuyển</span>
                    <span className="text-emerald-500 uppercase text-[10px] font-black">Miễn phí</span>
                  </div>
                  <div className="h-[1px] bg-slate-50 my-6"></div>
                  <div className="flex justify-between items-end">
                    <span className="font-bold text-slate-900">Tổng thanh toán</span>
                    <div className="text-right">
                       <p className="text-4xl font-black text-slate-900 tracking-tighter">{totalPrice.toLocaleString()}đ</p>
                       <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mt-1">Đã bao gồm VAT</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <button 
                    onClick={goToCheckout}
                    className="w-full bg-slate-900 text-white py-6 rounded-[2rem] font-black text-sm tracking-widest hover:bg-indigo-600 transition-all shadow-xl shadow-slate-100 active:scale-[0.98]"
                  >
                    TIẾN HÀNH THANH TOÁN
                  </button>
                  <p className="text-center text-[10px] font-bold text-slate-300 uppercase tracking-widest flex items-center justify-center gap-2 pt-4">
                    <ShieldCheck size={12}/> Bảo mật SSL 256-bit
                  </p>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

// Helper Component cho Badge dịch vụ
const ServiceItem = ({ icon, title, desc }) => (
  <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2 p-4">
    <div className="text-indigo-600 mb-2">{icon}</div>
    <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{title}</p>
    <p className="text-[11px] font-bold text-slate-400">{desc}</p>
  </div>
);

export default Cart;