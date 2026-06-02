package com.rainbowforest.productcatalogservice.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.rainbowforest.productcatalogservice.entity.Brand;
import com.rainbowforest.productcatalogservice.entity.Category;
import com.rainbowforest.productcatalogservice.entity.Product;
import com.rainbowforest.productcatalogservice.http.header.HeaderGenerator;
import com.rainbowforest.productcatalogservice.service.ProductService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;

import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class AdminProductControllerTest {

    @Autowired private MockMvc mockMvc;
    @MockBean private ProductService productService;
    @Autowired private ObjectMapper mapper;
    @Autowired private HeaderGenerator headerGenerator;

    private Product product;
    private Category category;
    private Brand brand;

    @BeforeEach
    void setUp() {
        category = new Category();
        category.setId(1L);
        category.setName("Smartphones");

        brand = new Brand();
        brand.setId(1L);
        brand.setName("Apple");

        product = new Product();
        product.setId(1L);
        product.setProductName("iPhone 15");
        product.setPrice(new BigDecimal("1000"));
        product.setCategory(category); // Dùng Object
        product.setBrand(brand);      // Dùng Object
    }

    @Test
    @DisplayName("Nên trả về 201 khi lưu sản phẩm thành công kèm ảnh")
    void shouldReturn201WhenProductIsSaved() throws Exception {
        String productJson = mapper.writeValueAsString(product);

        // Giả lập file ảnh gửi lên
        MockMultipartFile imageFile = new MockMultipartFile("imageFile", "test.jpg", "image/jpeg", "data".getBytes());
        // Giả lập param "product" chứa JSON string
        MockMultipartFile productPart = new MockMultipartFile("product", "", "application/json", productJson.getBytes());

        when(productService.saveProduct(any(Product.class))).thenReturn(product);

        mockMvc.perform(multipart("/admin/products")
                .file(imageFile)
                .file(productPart))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.productName").value("iPhone 15"))
                .andExpect(jsonPath("$.category.name").value("Smartphones")); // Kiểm tra name trong Object Category

        verify(productService, times(1)).saveProduct(any(Product.class));
    }
}