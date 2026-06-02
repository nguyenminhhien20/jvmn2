import React, { useEffect, useState } from 'react';
import { 
  ShoppingBag, Calendar, CheckCircle2, Clock, 
  Package, Search, Eye, Star, ArrowLeft, MoreVertical
} from 'lucide-react';
import orderService from '../services/orderService';
import recommendationService from '../services/recommendationService';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewProduct, setReviewProduct] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const IMAGE_BASE_URL = "http://localhost:8810/uploads/";

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await orderService.getMyOrders();
        setOrders(data?.reverse() || []);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-4 border-gray-100 border-t-black rounded-full animate-spin" />
        <p className="text-xs font-bold tracking-widest text-gray-400 uppercase">Đang tải dữ liệu...</p>
      </div>
    </div>
  );

  return (
    <div className="bg-[#FAFAFA] min-h-screen pb-20 font-sans text-gray-900">
      {/* Header tối giản */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button className="p-2 hover:bg-gray-50 rounded-full transition-all">
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Lịch sử đơn hàng</h1>
              <p className="text-xs text-gray-400 font-medium">Quản lý và theo dõi các giao dịch của bạn</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl border border-gray-100">
            <Search size={16} className="text-gray-400" />
            <input type="text" placeholder="Tìm mã đơn hàng..." className="bg-transparent border-none outline-none text-sm w-48" />
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {orders.length === 0 ? (
          <div className="bg-white rounded-3xl p-20 text-center border border-gray-100 shadow-sm">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package size={32} className="text-gray-300" />
            </div>
            <h3 className="text-lg font-bold">Chưa có đơn hàng nào</h3>
            <p className="text-gray-400 text-sm mt-2 mb-8">Bắt đầu mua sắm để lấp đầy lịch sử của bạn sếp ơi!</p>
            <button className="bg-black text-white px-8 py-3 rounded-xl text-sm font-bold hover:bg-gray-800 transition-all">
              Mua sắm ngay
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            {/* Table Header */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-100">
                    <th className="px-8 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400">Sản phẩm</th>
                    <th className="px-6 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400">Mã đơn</th>
                    <th className="px-6 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400">Ngày đặt</th>
                    <th className="px-6 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400">Trạng thái</th>
                    <th className="px-6 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400 text-right">Tổng tiền</th>
                    <th className="px-8 py-5 text-[11px] font-black uppercase tracking-[0.1em] text-gray-400 text-center">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50/30 transition-colors group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="relative flex-shrink-0">
                            <img 
                              src={`${IMAGE_BASE_URL}${order.items[0]?.product.image}`} 
                              className="w-14 h-14 object-cover rounded-xl bg-gray-100 border border-gray-100"
                              alt=""
                            />
                            {order.items.length > 1 && (
                              <div className="absolute -bottom-1 -right-1 bg-black text-white text-[10px] px-1.5 py-0.5 rounded-md font-bold">
                                +{order.items.length - 1}
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-gray-900 truncate max-w-[200px]">
                              {order.items[0]?.product.productName}
                            </p>
                            <p className="text-[11px] text-gray-400 font-medium mt-0.5">
                              {order.items.reduce((acc, item) => acc + item.quantity, 0)} mặt hàng
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-6 text-sm font-mono text-gray-400">#{order.id}</td>
                      <td className="px-6 py-6 text-sm font-medium text-gray-600">{order.orderedDate}</td>
                      <td className="px-6 py-6">
                        <StatusBadge status={order.status} />
                      </td>
                      <td className="px-6 py-6 text-right">
                        <span className="text-sm font-black">{(order.total || 0).toLocaleString()}đ</span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center justify-center gap-2">
                          {order.status === 'PAID' ? (
                            <button 
                              onClick={() => { setReviewProduct(order.items[0].product); setShowReviewModal(true); }}
                              className="bg-emerald-50 text-emerald-600 p-2.5 rounded-xl hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
                              title="Đánh giá"
                            >
                              <Star size={16} fill="currentColor" />
                            </button>
                          ) : (
                            <button className="bg-gray-50 text-gray-400 p-2.5 rounded-xl hover:bg-black hover:text-white transition-all shadow-sm">
                              <Eye size={16} />
                            </button>
                          )}
                          <button className="p-2.5 text-gray-300 hover:text-black transition-colors">
                            <MoreVertical size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Review Modal - Clean & Focus */}
      {showReviewModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-[2px]">
          <div className="bg-white w-full max-w-md rounded-[32px] p-8 shadow-2xl animate-in zoom-in-95">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold">Đánh giá sản phẩm</h3>
              <button onClick={() => setShowReviewModal(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Clock className="rotate-45 text-gray-400" size={20} /> {/* Thay X bằng icon xoay nếu muốn lạ mắt */}
              </button>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl mb-8">
               <img src={`${IMAGE_BASE_URL}${reviewProduct?.image}`} className="w-12 h-12 object-cover rounded-lg" alt="" />
               <p className="text-sm font-bold truncate">{reviewProduct?.productName}</p>
            </div>

            <div className="flex justify-center gap-3 mb-10">
              {[1, 2, 3, 4, 5].map(s => (
                <button key={s} onClick={() => setRating(s)} className="group transition-transform active:scale-90">
                  <Star 
                    size={36} 
                    fill={s <= rating ? "#000" : "none"} 
                    className={s <= rating ? "text-black" : "text-gray-200"} 
                    strokeWidth={1.5}
                  />
                </button>
              ))}
            </div>

            <textarea 
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Chia sẻ trải nghiệm của sếp về sản phẩm..."
              className="w-full bg-gray-50 rounded-2xl p-4 text-sm font-medium outline-none focus:ring-2 focus:ring-black/5 transition-all mb-8 h-32 resize-none border border-gray-100"
            />

            <button 
              onClick={() => { setShowReviewModal(false); alert("Cảm ơn sếp!"); }}
              className="w-full py-4 bg-black text-white text-sm font-bold rounded-2xl hover:opacity-90 transition-all shadow-xl shadow-black/10"
            >
              Gửi đánh giá ngay
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const StatusBadge = ({ status }) => {
  const isPaid = status === 'PAID';
  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
      isPaid ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
    }`}>
      <div className={`w-1.5 h-1.5 rounded-full ${isPaid ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`} />
      {isPaid ? 'Thành công' : 'Chờ xử lý'}
    </div>
  );
};

export default OrderHistory;