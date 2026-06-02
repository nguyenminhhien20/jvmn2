package com.rainbowforest.productcatalogservice.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.rainbowforest.productcatalogservice.entity.Product;

import java.util.List; // QUAN TRỌNG: Thêm dòng này để hết lỗi List
import com.rainbowforest.productcatalogservice.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;

import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/products") // Khớp hoàn toàn với Gateway RewritePath
public class ProductController {

    @Autowired
    private ProductService productService;

    // 1. Lấy danh sách (Sếp đang chạy OK)
    @GetMapping
    public ResponseEntity<Page<Product>> getProducts(Pageable pageable) {
        return new ResponseEntity<>(productService.getAllProducts(pageable), HttpStatus.OK);
    }

    // 2. Lấy chi tiết theo ID (FIX 404 Ở ĐÂY)
    // CỰC QUAN TRỌNG: Phải có ("id") trong @PathVariable để Spring Boot 3 nhận diện
    // đúng
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable("id") Long id) {
        System.out.println("============== DEBUG TỐI THƯỢNG ==============");
        System.out.println("🚀 Đã nhận yêu cầu tìm Sản phẩm ID: " + id);

        return productService.getProductById(id)
                .map(product -> {
                    System.out.println("✅ THÀNH CÔNG: Đã tìm thấy " + product.getProductName() + " trong Database!");
                    return new ResponseEntity<>(product, HttpStatus.OK);
                })
                .orElseGet(() -> {
                    System.out.println("❌ THẤT BẠI: Gọi DB nhưng Database bảo không có ID " + id);
                    return new ResponseEntity<>(HttpStatus.NOT_FOUND);
                });
    }

    // Thêm vào trong ProductController.java
    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<Product>> getProductsByCategory(@PathVariable("categoryId") Long categoryId) {
        System.out.println("🚀 Lọc sản phẩm theo Danh mục ID: " + categoryId);
        List<Product> products = productService.getProductsByCategoryId(categoryId);
        return new ResponseEntity<>(products, HttpStatus.OK);
    }

    @PostMapping(consumes = { "multipart/form-data" })
    public ResponseEntity<Product> createProduct(
            @RequestParam("product") String productJson,
            @RequestParam(value = "imageFile", required = false) MultipartFile imageFile) {

        try {
            ObjectMapper objectMapper = new ObjectMapper();
            Product product = objectMapper.readValue(productJson, Product.class);

            if (imageFile != null && !imageFile.isEmpty()) {
                product.setImage(productService.saveImage(imageFile));
            }

            return new ResponseEntity<>(productService.saveProduct(product), HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PutMapping(value = "/{id}", consumes = { "multipart/form-data" })
    public ResponseEntity<Product> updateProduct(
            @PathVariable Long id,
            @RequestParam("product") String productJson,
            @RequestParam(value = "imageFile", required = false) MultipartFile imageFile) {

        try {
            ObjectMapper objectMapper = new ObjectMapper();
            Product productDetails = objectMapper.readValue(productJson, Product.class);

            return productService.getProductById(id).map(existingProduct -> {
                if (imageFile != null && !imageFile.isEmpty()) {
                    productService.deleteImage(existingProduct.getImage());
                    productDetails.setImage(productService.saveImage(imageFile));
                } else {
                    productDetails.setImage(existingProduct.getImage());
                }
                productDetails.setId(id);
                return new ResponseEntity<>(productService.saveProduct(productDetails), HttpStatus.OK);
            }).orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        if (productService.exists(id)) {
            productService.deleteProduct(id);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }
}