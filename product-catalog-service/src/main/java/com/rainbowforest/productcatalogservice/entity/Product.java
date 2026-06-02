package com.rainbowforest.productcatalogservice.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

@Entity
@Table (name = "products")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Product {

    @Id
    @GeneratedValue (strategy = GenerationType.IDENTITY)
    private Long id;

    @Column (name = "product_name")
    @NotNull
    private String productName;

    @Column (name = "price")
    @NotNull
    private BigDecimal price;

    @Column (name = "description")
    private String description;

    // --- THAY ĐỔI: Chuyển từ String sang @ManyToOne ---
    @ManyToOne
    @JoinColumn(name = "category_id") // Cột khóa ngoại trong DB
    @NotNull
    private Category category;

    // --- THÊM MỚI: Kết nối với Brand ---
    @ManyToOne
    @JoinColumn(name = "brand_id") // Cột khóa ngoại trong DB
    @NotNull
    private Brand brand;

    @Column (name = "availability")
    @NotNull
    private int availability;

    @Column (name = "image")
    private String image;

    public Product() {}

    // --- GETTER VÀ SETTER ---

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getProductName() { return productName; }
    public void setProductName(String productName) { this.productName = productName; }

    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Category getCategory() { return category; }
    public void setCategory(Category category) { this.category = category; }

    public Brand getBrand() { return brand; }
    public void setBrand(Brand brand) { this.brand = brand; }

    public int getAvailability() { return availability; }
    public void setAvailability(int availability) { this.availability = availability; }

    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }
}