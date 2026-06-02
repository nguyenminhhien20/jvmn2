import React, { useEffect, useState } from 'react';
import productService from '../services/productService';
import ProductCard from './ProductCard'; // Import component con

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productService.getAll();
        // Backend trả về Spring Page thì lấy response.content
        setProducts(response.content || response); 
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch products:", error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <div className="text-center p-5">Đang tải sản phẩm...</div>;

 // Trong file ProductList.jsx của bạn
return (
  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
    {/* Kiểm tra products có phải là mảng và có phần tử không trước khi map */}
    {Array.isArray(products) && products.length > 0 ? (
      products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))
    ) : (
      <div className="col-span-4 text-center py-10 text-gray-500">
        Không có sản phẩm nào để hiển thị.
      </div>
    )}
  </div>
);
};

export default ProductList;