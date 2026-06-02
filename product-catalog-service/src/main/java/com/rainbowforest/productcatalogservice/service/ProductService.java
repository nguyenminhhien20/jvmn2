package com.rainbowforest.productcatalogservice.service;

import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile; // Thêm import này
import com.rainbowforest.productcatalogservice.entity.Product;
import java.util.List;

public interface ProductService {

    Page<Product> getAllProducts(Pageable pageable);

    Page<Product> getAllProductsByCategory(String category, Pageable pageable);

    Optional<Product> getProductById(Long id);

    List<Product> getAllProductsByName(String name);

    Product saveProduct(Product product);

    // THÊM: Lưu file ảnh vào server và trả về tên file
    String saveImage(MultipartFile file);

    // THÊM: Xóa file ảnh khỏi server
    void deleteImage(String fileName);

    void deleteProduct(Long productId);
    
    boolean exists(Long id);

    List<Product> getProductsByCategoryId(Long categoryId);
}