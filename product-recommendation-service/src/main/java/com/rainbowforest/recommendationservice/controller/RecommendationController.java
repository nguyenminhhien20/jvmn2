package com.rainbowforest.recommendationservice.controller;

import com.rainbowforest.recommendationservice.feignClient.ProductClient;
import com.rainbowforest.recommendationservice.feignClient.UserClient;
import com.rainbowforest.recommendationservice.http.header.HeaderGenerator;
import com.rainbowforest.recommendationservice.model.Product;
import com.rainbowforest.recommendationservice.model.Recommendation;
import com.rainbowforest.recommendationservice.model.User;
import com.rainbowforest.recommendationservice.service.RecommendationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import java.util.List;

@RestController
@RequestMapping("/recommendations") // CHUẨN HOÁ: Cho tất cả các hàm bắt đầu bằng /recommendations
public class RecommendationController {

    @Autowired
    private RecommendationService recommendationService;

    @Autowired
    private ProductClient productClient;

    @Autowired
    private UserClient userClient;
    
    @Autowired
    private HeaderGenerator headerGenerator;

    // 1. GET ALL CHO USER (Cần truyền tên sản phẩm)
    // URL Postman: GET http://localhost:8900/api/recommendations?name=Iphone15
    @GetMapping
    public ResponseEntity<List<Recommendation>> getAllRating(@RequestParam("name") String productName){
        List<Recommendation> recommendations = recommendationService.getAllRecommendationByProductName(productName);
        if(!recommendations.isEmpty()) {
            return ResponseEntity.status(HttpStatus.OK)
                    .headers(headerGenerator.getHeadersForSuccessGetMethod())
                    .body(recommendations);
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .headers(headerGenerator.getHeadersForError())
                .body(null);
    }

    // 2. GET ALL CHO ADMIN (Không cần truyền tên)
    // URL Postman: GET http://localhost:8900/api/recommendations/all
    @GetMapping("/all")
    public ResponseEntity<List<Recommendation>> getAllForAdmin(){
        try {
            // Lưu ý: Nếu Service chưa có hàm này, sếp phải thêm vào nhé! (Đã nhắc ở tin nhắn trước)
            List<Recommendation> allReviews = recommendationService.getAllRecommendations();
            return ResponseEntity.status(HttpStatus.OK)
                    .headers(headerGenerator.getHeadersForSuccessGetMethod())
                    .body(allReviews);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .headers(headerGenerator.getHeadersForError())
                    .body(null);
        }
    }
    
    // 3. POST ĐÁNH GIÁ MỚI (Đã sửa URL)
    // URL Postman: POST http://localhost:8900/api/recommendations/user/1/product/1?rating=5
   @PostMapping("/user/{userId}/product/{productId}")
    public ResponseEntity<Recommendation> saveRecommendations(
            @PathVariable ("userId") Long userId,
            @PathVariable ("productId") Long productId,
            @RequestParam ("rating") int rating,
            @RequestParam ("comment") String comment, // Nhận thêm comment
            HttpServletRequest request){
        
        Product product = productClient.getProductById(productId);
        User user = userClient.getUserById(userId);
        
        if(product != null && user != null) {
            try {
                Recommendation recommendation = new Recommendation();
                recommendation.setProduct(product);
                recommendation.setUser(user);
                recommendation.setRating(rating);
                recommendation.setComment(comment); // Lưu comment
                recommendationService.saveRecommendation(recommendation);
                
                return ResponseEntity.status(HttpStatus.CREATED)
                        .headers(headerGenerator.getHeadersForSuccessPostMethod(request, recommendation.getId()))
                        .body(recommendation);
            } catch (Exception e) {
                e.printStackTrace();
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).headers(headerGenerator.getHeadersForError()).body(null);
            }
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).headers(headerGenerator.getHeadersForError()).body(null);
    }
    // 4. DELETE ĐÁNH GIÁ
    // URL Postman: DELETE http://localhost:8900/api/recommendations/1
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRecommendations(@PathVariable("id") Long id){
        Recommendation recommendation = recommendationService.getRecommendationById(id);
        if(recommendation != null) {
            try {
                recommendationService.deleteRecommendation(id);
                return ResponseEntity.status(HttpStatus.OK)
                        .headers(headerGenerator.getHeadersForSuccessGetMethod())
                        .build();
            }catch (Exception e) {
                e.printStackTrace();
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                        .headers(headerGenerator.getHeadersForError())
                        .build();  
            }
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .headers(headerGenerator.getHeadersForError())
                .build();
    }
}