package com.rainbowforest.productcatalogservice.service;

import com.rainbowforest.productcatalogservice.entity.Category;
import com.rainbowforest.productcatalogservice.repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class CategoryServiceImpl implements CategoryService {
    @Autowired private CategoryRepository categoryRepository;
    @Value("${file.upload-dir:uploads}") private String uploadDir;

    @Override public List<Category> getAllCategories() { return categoryRepository.findAll(); }
    @Override public Optional<Category> getCategoryById(Long id) { return categoryRepository.findById(id); }
    @Override public Category saveCategory(Category category) { return categoryRepository.save(category); }
    @Override public void deleteCategory(Long id) { categoryRepository.deleteById(id); }

    @Override
    public void toggleStatus(Long id) {
        categoryRepository.findById(id).ifPresent(category -> {
            category.setActive(!category.isActive());
            categoryRepository.save(category);
        });
    }


}