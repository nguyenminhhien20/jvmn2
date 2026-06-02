import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import productService from '../services/productService';
import orderService from '../services/orderService';
import recommendationService from '../services/recommendationService';
import { initCartCookie } from '../utils/cartHelper';
import { ShoppingCart, Zap, ShieldCheck, Truck, RotateCcw, Star, MessageSquare, User } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  const IMAGE_BASE_URL = "http://localhost:8810/uploads/";

  const fetchData = async () => {
    try {
      setLoading(true);
      const data = await productService.getById(id);
      setProduct(data);
      
      if (data && data.productName) {
        // GỌI API LẤY REVIEW
        const res = await recommendationService.getReviewsByProduct(data.productName);
        
        // FIX LỖI Ở ĐÂY: Vì interceptor đã bóc tách data, nên res lúc này chính là cái Mảng
        // Nếu res là mảng thì dùng luôn, không thì mới tìm trong .data
        const finalReviews = Array.isArray(res) ? res : (res?.data || []);
        setReviews(finalReviews);
      }
    } catch (err) {
      console.error("Lỗi lấy dữ liệu:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0); 
    fetchData();
  }, [id]);

  // Tính trung bình cộng sao
  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length).toFixed(1)
    : 5.0;

  const renderStars = (count, size = 16) => {
    return [...Array(5)].map((_, i) => (
      <Star 
        key={i} 
        size={size} 
        fill={i < Math.round(count) ? "#EAB308" : "transparent"} 
        className={i < Math.round(count) ? "text-yellow-500" : "text-slate-200"} 
      />
    ));
  };

  if (loading) return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header /><div className="flex-1 flex justify-center items-center"><div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div></div><Footer />
    </div>
  );

  if (!product) return <div className="text-center py-20 font-bold">Sản phẩm không tồn tại!</div>;

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      <Header />
      
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4 text-sm text-slate-500">
        <span className="hover:text-blue-600 cursor-pointer" onClick={() => navigate('/')}>Trang chủ</span> 
        <span className="mx-2">/</span> 
        <span className="font-bold text-slate-800">{product.productName}</span>
      </div>

      <div className="container mx-auto px-4 pb-12">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Hình ảnh */}
            <div className="bg-slate-50 rounded-3xl p-8 flex items-center justify-center border border-slate-100">
              <img 
                src={`${IMAGE_BASE_URL}${product.image}`} 
                className="w-full max-w-md object-contain"
                onError={(e) => e.target.src = 'https://placehold.co/400x400?text=No+Image'}
                alt=""
              />
            </div>

            {/* Thông tin */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider">{product.brand?.name || "Premium"}</span>
                  <div className="flex items-center gap-1 ml-2 text-yellow-500 font-bold">
                    {renderStars(averageRating)}
                    <span className="text-slate-400 text-sm ml-1">({reviews.length} đánh giá)</span>
                  </div>
                </div>
                <h1 className="text-4xl font-black text-slate-800 mb-4">{product.productName}</h1>
                <div className="text-4xl font-black text-red-600">{product.price?.toLocaleString('vi-VN')} đ</div>
              </div>

              {/* Cam kết */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-100 font-bold text-xs text-slate-600">
                   <ShieldCheck className="text-blue-500" size={20}/> BẢO HÀNH CHÍNH HÃNG
                </div>
                <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-100 font-bold text-xs text-slate-600">
                   <Truck className="text-green-500" size={20}/> GIAO HÀNG 24H
                </div>
              </div>

              {/* Nút bấm */}
              <div className="pt-6 flex gap-4">
                <button onClick={() => navigate('/checkout', { state: { product, quantity } })} className="flex-1 bg-red-600 text-white py-4 rounded-2xl font-black text-xl hover:bg-red-700 shadow-xl shadow-red-100 flex justify-center items-center gap-3">
                  <Zap size={24} fill="currentColor"/> MUA NGAY
                </button>
                <button onClick={async () => { initCartCookie(); await orderService.addToCart(product.id, quantity); alert("Đã thêm vào giỏ!"); }} className="flex-1 bg-white text-blue-600 border-2 border-blue-600 py-4 rounded-2xl font-black text-xl hover:bg-blue-600 hover:text-white transition-all flex justify-center items-center gap-3">
                  <ShoppingCart size={24} /> GIỎ HÀNG
                </button>
              </div>
            </div>
          </div>

          {/* HIỂN THỊ ĐÁNH GIÁ (PHẦN QUAN TRỌNG) */}
          <div className="mt-20 border-t border-slate-100 pt-16">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3">
                <div className="w-2 h-8 bg-yellow-500 rounded-full"></div> ĐÁNH GIÁ TỪ KHÁCH HÀNG
              </h2>
              <div className="text-right">
                <div className="text-5xl font-black text-slate-800">{averageRating}</div>
                <div className="flex justify-end gap-1 mt-1">{renderStars(averageRating, 20)}</div>
                <p className="text-xs font-bold text-slate-400 mt-2 uppercase">Dựa trên {reviews.length} khách mua hàng</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviews.length === 0 ? (
                <div className="col-span-full py-20 bg-slate-50 rounded-3xl text-center border-2 border-dashed border-slate-200">
                  <MessageSquare size={48} className="mx-auto text-slate-200 mb-4" />
                  <p className="text-slate-400 font-bold">Chưa có ai đánh giá món này sếp ơi!</p>
                </div>
              ) : (
                reviews.map((rev) => (
                  <div key={rev.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white font-black shadow-lg">
                        {rev.user?.userName?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-black text-slate-800">{rev.user?.userName}</p>
                        <div className="flex gap-0.5">{renderStars(rev.rating, 12)}</div>
                      </div>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-2xl italic text-slate-600 font-medium">
                      "{rev.comment || "Hàng dùng rất tuyệt vời!"}"
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProductDetail;