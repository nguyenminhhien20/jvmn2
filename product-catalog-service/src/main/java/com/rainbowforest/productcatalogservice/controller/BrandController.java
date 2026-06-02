package com.rainbowforest.productcatalogservice.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.rainbowforest.productcatalogservice.entity.Brand;
import com.rainbowforest.productcatalogservice.service.BrandService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/brands") // Khớp hoàn toàn với cấu hình Gateway
public class BrandController {

    @Autowired
    private BrandService brandService;

    // 1. Lấy toàn bộ danh sách
    @GetMapping
    public ResponseEntity<List<Brand>> getAllBrands() {
        return new ResponseEntity<>(brandService.getAllBrands(), HttpStatus.OK);
    }

    // 2. Lấy chi tiết theo ID (Dùng cho màn hình Edit)
    @GetMapping("/{id}")
    public ResponseEntity<Brand> getBrandById(@PathVariable("id") Long id) {
        System.out.println("============== DEBUG BRAND ==============");
        System.out.println("🚀 Đã nhận yêu cầu tìm Thương hiệu ID: " + id);

        return brandService.getBrandById(id)
                .map(brand -> {
                    System.out.println("✅ THÀNH CÔNG: Tìm thấy Brand " + brand.getName());
                    return new ResponseEntity<>(brand, HttpStatus.OK);
                })
                .orElseGet(() -> {
                    System.out.println("❌ THẤT BẠI: Không tìm thấy ID " + id);
                    return new ResponseEntity<>(HttpStatus.NOT_FOUND);
                });
    }

    // 3. Thêm mới (Gửi kèm logo qua FormData)
    @PostMapping(consumes = {"multipart/form-data"})
    public ResponseEntity<Brand> createBrand(
            @RequestParam("brand") String brandJson,
            @RequestParam(value = "logo", required = false) MultipartFile file) {

        try {
            ObjectMapper objectMapper = new ObjectMapper();
            Brand brand = objectMapper.readValue(brandJson, Brand.class);

            if (file != null && !file.isEmpty()) {
                brand.setLogo(brandService.saveLogo(file));
            }

            return new ResponseEntity<>(brandService.saveBrand(brand), HttpStatus.CREATED);
        } catch (Exception e) {
            System.err.println("Lỗi tạo Brand: " + e.getMessage());
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // 4. Cập nhật (Sửa thông tin và Logo)
    @PutMapping(value = "/{id}", consumes = {"multipart/form-data"})
    public ResponseEntity<Brand> updateBrand(
            @PathVariable("id") Long id,
            @RequestParam("brand") String brandJson,
            @RequestParam(value = "logo", required = false) MultipartFile file) {

        try {
            ObjectMapper objectMapper = new ObjectMapper();
            Brand brandDetails = objectMapper.readValue(brandJson, Brand.class);

            return brandService.getBrandById(id).map(existingBrand -> {
                // Nếu có file logo mới thì thay, không thì giữ logo cũ
                if (file != null && !file.isEmpty()) {
                    // Nếu sếp có hàm xóa ảnh cũ thì gọi ở đây, ví dụ: brandService.deleteLogo(existingBrand.getLogo());
                    brandDetails.setLogo(brandService.saveLogo(file));
                } else {
                    brandDetails.setLogo(existingBrand.getLogo());
                }
                
                brandDetails.setId(id); // Đảm bảo đúng ID cần sửa
                return new ResponseEntity<>(brandService.saveBrand(brandDetails), HttpStatus.OK);
            }).orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));

        } catch (Exception e) {
            System.err.println("Lỗi cập nhật Brand: " + e.getMessage());
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // 5. Đổi trạng thái (PATCH)
@PutMapping("/{id}/status")
public ResponseEntity<Void> toggleStatus(@PathVariable("id") Long id) {
    if (brandService.getBrandById(id).isPresent()) {
        brandService.toggleStatus(id);
        return new ResponseEntity<>(HttpStatus.OK);
    }
    return new ResponseEntity<>(HttpStatus.NOT_FOUND);
}

    // 6. Xóa
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBrand(@PathVariable("id") Long id) {
        if (brandService.getBrandById(id).isPresent()) {
            brandService.deleteBrand(id);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }
}