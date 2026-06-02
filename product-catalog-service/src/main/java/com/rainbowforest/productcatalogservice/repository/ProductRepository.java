package com.rainbowforest.productcatalogservice.repository;

import com.rainbowforest.productcatalogservice.entity.Brand;
import com.rainbowforest.productcatalogservice.entity.Category;
import com.rainbowforest.productcatalogservice.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    // 1. Tìm theo Category (Dùng Object Category)
    Page<Product> findAllByCategory(Category category, Pageable pageable);

    // 2. Tìm theo Tên Category (Xuyên qua quan hệ - Dùng String name)
    // Spring Data JPA sẽ tự hiểu: Vào category -> lấy trường name để so sánh
    Page<Product> findAllByCategory_Name(String categoryName, Pageable pageable);

    // 3. Tìm theo Brand (Dùng Object Brand)
    Page<Product> findAllByBrand(Brand brand, Pageable pageable);

    // 4. Tìm theo Tên Brand (Xuyên qua quan hệ)
    Page<Product> findAllByBrand_Name(String brandName, Pageable pageable);

    // 5. Tìm kiếm theo tên sản phẩm (Giữ nguyên)
    List<Product> findAllByProductNameContainingIgnoreCase(String productName);
    
    List<Product> findByCategoryId(Long categoryId);

}