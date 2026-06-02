package com.rainbowforest.productcatalogservice.controller;

import com.rainbowforest.productcatalogservice.entity.Category;
import com.rainbowforest.productcatalogservice.entity.Product;
import com.rainbowforest.productcatalogservice.service.ProductService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Collections;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class ProductControllerTests {

    @Autowired private MockMvc mockMvc;
    @MockBean private ProductService productService;

    private Product product;
    private Page<Product> productPage;

    @BeforeEach
    void setUp() {
        Category category = new Category();
        category.setName("Smartphones");

        product = new Product();
        product.setId(1L);
        product.setProductName("iPhone 15");
        product.setCategory(category);

        productPage = new PageImpl<>(Collections.singletonList(product));
    }

    @Test
    @DisplayName("Nên lọc sản phẩm theo category có phân trang")
    void shouldFilterByCategoryWithPaging() throws Exception {
        // Mock service nhận String nhưng Page trả về chứa Product có Category object
        when(productService.getAllProductsByCategory(eq("Smartphones"), any(Pageable.class)))
                .thenReturn(productPage);

        mockMvc.perform(get("/products")
                .param("category", "Smartphones"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content[0].category.name").value("Smartphones"));
    }

    @Test
    @DisplayName("Nên trả về chi tiết sản phẩm khi ID tồn tại")
    void shouldReturnProductDetailWhenIdExists() throws Exception {
        when(productService.getProductById(1L)).thenReturn(Optional.of(product));

        mockMvc.perform(get("/products/{id}", 1L))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.productName").value("iPhone 15"));
    }
}