package com.rainbowforest.productcatalogservice.service;

import com.rainbowforest.productcatalogservice.entity.Brand;
import com.rainbowforest.productcatalogservice.repository.BrandRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;
import java.nio.file.*;
import java.util.*;

@Service
public class BrandServiceImpl implements BrandService {
    @Autowired private BrandRepository brandRepository;
    @Value("${file.upload-dir:uploads}") private String uploadDir;

    @Override public List<Brand> getAllBrands() { return brandRepository.findAll(); }
    @Override public Optional<Brand> getBrandById(Long id) { return brandRepository.findById(id); }
    @Override public Brand saveBrand(Brand brand) { return brandRepository.save(brand); }
    @Override public void deleteBrand(Long id) { brandRepository.deleteById(id); }

    @Override
    public void toggleStatus(Long id) {
        brandRepository.findById(id).ifPresent(brand -> {
            brand.setActive(!brand.isActive());
            brandRepository.save(brand);
        });
    }

    @Override
    public String saveLogo(MultipartFile file) {
        try {
            Path path = Paths.get(uploadDir);
            if (!Files.exists(path)) Files.createDirectories(path);
            String name = UUID.randomUUID().toString() + "_" + StringUtils.cleanPath(file.getOriginalFilename());
            Files.copy(file.getInputStream(), path.resolve(name), StandardCopyOption.REPLACE_EXISTING);
            return name;
        } catch (Exception e) { throw new RuntimeException("Lỗi lưu logo"); }
    }
}