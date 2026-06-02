package com.rainbowforest.productcatalogservice.service;

import com.rainbowforest.productcatalogservice.entity.Product;
import com.rainbowforest.productcatalogservice.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;


import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@Transactional
public class ProductServiceImpl implements ProductService {

    @Autowired
    private ProductRepository productRepository;

    // Lấy đường dẫn từ application.properties, mặc định là "uploads"
    @Value("${file.upload-dir:uploads}")
    private String uploadDir;

    @Override
    @Transactional(readOnly = true)
    public Page<Product> getAllProducts(Pageable pageable) {
        return productRepository.findAll(pageable);
    }

   @Override
    @Transactional(readOnly = true)
    public Page<Product> getAllProductsByCategory(String categoryName, Pageable pageable) {
        // SỬA TẠI ĐÂY: Gọi findAllByCategory_Name thay vì findAllByCategory
        return productRepository.findAllByCategory_Name(categoryName, pageable);
    }
    @Override
    @Transactional(readOnly = true)
    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Product> getAllProductsByName(String name) {
        return productRepository.findAllByProductNameContainingIgnoreCase(name);
    }

    @Override
    public Product saveProduct(Product product) {
        return productRepository.save(product);
    }

    @Override
    public String saveImage(MultipartFile file) {
        try {
            // 1. Tạo thư mục nếu chưa có
            Path uploadPath = Paths.get(uploadDir);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            // 2. Tạo tên file duy nhất bằng UUID để tránh trùng lặp
            String originalFileName = StringUtils.cleanPath(file.getOriginalFilename());
            String fileName = UUID.randomUUID().toString() + "_" + originalFileName;

            // 3. Copy file vào thư mục đích
            Path filePath = uploadPath.resolve(fileName);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            return fileName;
        } catch (IOException e) {
            throw new RuntimeException("Lỗi: Không thể lưu file ảnh! " + e.getMessage());
        }
    }

    @Override
    public void deleteImage(String fileName) {
        if (fileName == null || fileName.isEmpty()) return;
        try {
            Path filePath = Paths.get(uploadDir).resolve(fileName);
            Files.deleteIfExists(filePath);
        } catch (IOException e) {
            System.err.println("Cảnh báo: Không thể xóa file vật lý: " + fileName);
        }
    }

    @Override
    public void deleteProduct(Long productId) {
        productRepository.findById(productId).ifPresent(product -> {
            // Xóa ảnh vật lý trước khi xóa bản ghi trong DB
            deleteImage(product.getImage());
            productRepository.deleteById(productId);
        });
    }

    @Override
    @Transactional(readOnly = true)
    public boolean exists(Long id) {
        return productRepository.existsById(id);
    }
    @Override
    public List<Product> getProductsByCategoryId(Long categoryId) {
        return productRepository.findByCategoryId(categoryId);
    }
}