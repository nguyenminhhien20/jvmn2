import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Eye, ArrowLeftRight } from 'lucide-react';
import orderService from '../services/orderService';
import { initCartCookie } from '../utils/cartHelper';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  if (!product) return null;

  const handleAddToCart = async (e) => {
    e.stopPropagation(); 
    try {
      initCartCookie();
      await orderService.addToCart(product.id, 1);
      alert("Đã thêm vào giỏ hàng!");
    } catch (error) {
      alert("Không thêm được vào giỏ!");
    }
  };

  const handleBuyNow = (e) => {
    e.stopPropagation();
    navigate('/checkout', { state: { product } });
  };

  // Hàm chuyển sang trang chi tiết
  const handleViewDetail = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div 
      onClick={handleViewDetail} // Bấm vào bất kỳ đâu trên card cũng xem được chi tiết
      className="group relative bg-white rounded-xl p-4 shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 cursor-pointer"
    >
      {/* Icon phụ góc trên bên phải */}
      <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <button 
          onClick={(e) => { e.stopPropagation(); handleViewDetail(); }}
          className="p-2 bg-white rounded-full shadow-md hover:bg-blue-600 hover:text-white transition-colors"
          title="Xem chi tiết"
        >
          <Eye size={18} />
        </button>
        <button className="p-2 bg-white rounded-full shadow-md hover:bg-blue-600 hover:text-white transition-colors">
          <ArrowLeftRight size={18} />
        </button>
      </div>

      {/* Ảnh sản phẩm */}
      <div className="overflow-hidden rounded-lg aspect-square mb-4">
        <img 
          src={`http://localhost:8810/uploads/${product.image}`} 
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" 
          alt={product.productName} 
          onError={(e) => e.target.src = 'https://placehold.co/300x300?text=No+Image'}
        />
      </div>

      {/* Thông tin */}
      <h3 className="font-semibold text-gray-800 text-sm md:text-base h-12 line-clamp-2 mb-2 leading-tight group-hover:text-blue-600 transition-colors">
        {product.productName}
      </h3>

      <div className="flex flex-col gap-1 mb-4">
        <div className="flex items-center gap-2">
          <span className="text-red-600 font-bold text-lg">
            {product.price?.toLocaleString('vi-VN')}đ
          </span>
        </div>
      </div>

      {/* Nút bấm */}
      <div className="flex gap-2">
        <button 
          onClick={handleBuyNow}
          className="flex-1 bg-slate-900 text-white py-2 rounded-lg text-sm font-bold hover:bg-red-600 transition-colors uppercase tracking-wider shadow-md"
        >
          Mua ngay
        </button>
        <button 
          onClick={handleAddToCart}
          className="bg-blue-50 text-blue-600 p-2 rounded-lg hover:bg-blue-600 hover:text-white transition-all shadow-sm"
          title="Thêm vào giỏ"
        >
          <ShoppingCart size={20} />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;