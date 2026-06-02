package com.rainbowforest.productcatalogservice.service;

import com.rainbowforest.productcatalogservice.entity.Brand;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;
import java.util.Optional;

public interface BrandService {
    List<Brand> getAllBrands();
    Optional<Brand> getBrandById(Long id);
    Brand saveBrand(Brand brand);
    void deleteBrand(Long id);
    void toggleStatus(Long id);
    String saveLogo(MultipartFile file);
}