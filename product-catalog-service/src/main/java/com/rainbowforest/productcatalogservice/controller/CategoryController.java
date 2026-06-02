package com.rainbowforest.productcatalogservice.controller;


import com.rainbowforest.productcatalogservice.entity.Category;
import com.rainbowforest.productcatalogservice.service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/categories") // Khớp hoàn toàn với Gateway
public class CategoryController {

    @Autowired
    private CategoryService categoryService;

    // 1. Lấy toàn bộ danh sách
       @GetMapping
    public ResponseEntity<List<Category>> getAllCategories() {
        return new ResponseEntity<>(categoryService.getAllCategories(), HttpStatus.OK);
    }

    // 2. Lấy chi tiết theo ID (Dùng cho màn hình Edit)
    @GetMapping("/{id}")
    public ResponseEntity<Category> getCategoryById(@PathVariable("id") Long id) {
        System.out.println("============== DEBUG CATEGORY ==============");
        System.out.println("🚀 Đã nhận yêu cầu tìm Danh mục ID: " + id);

        return categoryService.getCategoryById(id)
                .map(category -> {
                    System.out.println("✅ THÀNH CÔNG: Tìm thấy Category " + category.getName());
                    return new ResponseEntity<>(category, HttpStatus.OK);
                })
                .orElseGet(() -> {
                    System.out.println("❌ THẤT BẠI: Không tìm thấy ID " + id);
                    return new ResponseEntity<>(HttpStatus.NOT_FOUND);
                });
    }

    // 3. Thêm mới (Dùng JSON thuần vì Category thường không có upload ảnh)
    @PostMapping
    public ResponseEntity<Category> createCategory(@RequestBody Category category) {
        try {
            return new ResponseEntity<>(categoryService.saveCategory(category), HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // 4. Cập nhật (Dùng JSON thuần)
    @PutMapping("/{id}")
    public ResponseEntity<Category> updateCategory(@PathVariable("id") Long id, @RequestBody Category categoryDetails) {
        return categoryService.getCategoryById(id).map(existingCategory -> {
            existingCategory.setName(categoryDetails.getName());
            existingCategory.setDescription(categoryDetails.getDescription());
            // Cập nhật các trường khác nếu có
            
            return new ResponseEntity<>(categoryService.saveCategory(existingCategory), HttpStatus.OK);
        }).orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    // 5. Xóa
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCategory(@PathVariable("id") Long id) {
        if (categoryService.getCategoryById(id).isPresent()) {
            categoryService.deleteCategory(id);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }
}