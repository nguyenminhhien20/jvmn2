package com.rainbowforest.productcatalogservice.service;

import com.rainbowforest.productcatalogservice.entity.Category;
import com.rainbowforest.productcatalogservice.entity.Product;
import com.rainbowforest.productcatalogservice.repository.ProductRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import java.util.Collections;


import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;

@ExtendWith(MockitoExtension.class)
class ProductServiceTests {

    @Mock private ProductRepository productRepository;
    @InjectMocks private ProductServiceImpl productService;

    private Product product;
    private Category category;

    @BeforeEach
    void setUp() {
        category = new Category();
        category.setName("Smartphones");

        product = new Product();
        product.setId(1L);
        product.setProductName("iPhone 15");
        product.setCategory(category);
    }

    @Test
    @DisplayName("Nên lấy sản phẩm theo Category Name có phân trang")
    void get_all_product_by_category_test() {
        Page<Product> page = new PageImpl<>(Collections.singletonList(product));
        Pageable pageable = PageRequest.of(0, 10);

        // Khớp với hàm Repository mới: findAllByCategory_Name
        Mockito.when(productRepository.findAllByCategory_Name(eq("Smartphones"), any(Pageable.class)))
                .thenReturn(page);

        Page<Product> result = productService.getAllProductsByCategory("Smartphones", pageable);

        assertNotNull(result);
        assertEquals("Smartphones", result.getContent().get(0).getCategory().getName());
        Mockito.verify(productRepository, Mockito.times(1)).findAllByCategory_Name("Smartphones", pageable);
    }

    @Test
    @DisplayName("Nên lưu sản phẩm thành công")
    void save_product_test() {
        Mockito.when(productRepository.save(any(Product.class))).thenReturn(product);

        Product saved = productService.saveProduct(product);

        assertNotNull(saved);
        assertEquals("iPhone 15", saved.getProductName());
    }
}