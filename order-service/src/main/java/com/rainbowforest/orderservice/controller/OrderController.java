package com.rainbowforest.orderservice.controller;

import com.rainbowforest.orderservice.domain.Order;
import com.rainbowforest.orderservice.domain.OrderStatus;
import com.rainbowforest.orderservice.http.header.HeaderGenerator;
import com.rainbowforest.orderservice.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;
import java.util.List;

@RestController
@RequestMapping("/order")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private HeaderGenerator headerGenerator;

    @GetMapping
    public ResponseEntity<List<Order>> getAllOrders() {
        List<Order> orders = orderService.findAll();
        if (orders.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        }
        return new ResponseEntity<>(orders, HttpStatus.OK);
    }

@PostMapping("/{userId}")
    public ResponseEntity<Order> saveOrder(
            @PathVariable("userId") Long userId,
            @CookieValue(value = "cartId", required = false) String cartId, // Thêm required = false để không bị chết ngắc ngay từ cửa
            HttpServletRequest request) {
        try {
            if (cartId == null) {
                throw new RuntimeException("LỖI: Trình duyệt không gửi Cookie cartId lên cho Java!");
            }
            String cleanCartId = cartId.replace("cartId=", "");
            Order order = orderService.processCheckout(userId, cleanCartId);
            return new ResponseEntity<>(
                    order,
                    headerGenerator.getHeadersForSuccessPostMethod(request, order.getId()),
                    HttpStatus.CREATED);
        } catch (Exception ex) {
            ex.printStackTrace(); // ÉP NÓ PHẢI IN LỖI RA CONSOLE CHO SẾP XEM
            return new ResponseEntity<>(null, headerGenerator.getHeadersForError(), HttpStatus.BAD_REQUEST);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOrder(@PathVariable("id") Long id) {
        try {
            orderService.deleteOrder(id);
            return new ResponseEntity<>(HttpStatus.OK);
        } catch (Exception ex) {
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // THÊM MỚI: API thay đổi trạng thái đơn hàng (Dùng cho giao diện Admin)
  // ĐỔI TỪ @PatchMapping SANG @PutMapping
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateOrderStatus(
            @PathVariable("id") Long id, 
            @RequestParam("status") OrderStatus status) {
        try {
            Order updatedOrder = orderService.updateOrderStatus(id, status);
            return new ResponseEntity<>(updatedOrder, HttpStatus.OK);
        } catch (Exception ex) {
            ex.printStackTrace();
            return new ResponseEntity<>("Lỗi: " + ex.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }
    // API lấy link thanh toán MoMo cho một đơn hàng cụ thể
    @PostMapping("/{id}/momo")
    public ResponseEntity<?> createMomoPayment(@PathVariable("id") Long id) {
        try {
            // Gọi service để lấy payUrl từ MoMo
            String payUrl = orderService.createMomoPayment(id);
            return ResponseEntity.ok(java.util.Map.of("payUrl", payUrl));
        } catch (Exception ex) {
            return new ResponseEntity<>("Lỗi tạo thanh toán MoMo: " + ex.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    // Thêm vào OrderController.java

@PostMapping("/momo-ipn")
public ResponseEntity<?> momoCallback(@RequestBody java.util.Map<String, Object> payload) {
    try {
        System.out.println(">>> NHẬN TIN TỪ MOMO: " + payload);
        
        // 1. Lấy thông tin từ MoMo gửi về
        String orderIdStr = (String) payload.get("orderId"); // VD: "27T171247..."
        Integer resultCode = (Integer) payload.get("resultCode"); // 0 là thành công

        // 2. Tách lấy ID thật của đơn hàng (bỏ phần đuôi Timestamp)
        String realOrderId = orderIdStr.split("T")[0];
        Long id = Long.parseLong(realOrderId);

        // 3. Nếu thanh toán thành công (resultCode == 0)
        if (resultCode == 0) {
            // Cập nhật trạng thái đơn hàng sang PAID (hoặc trạng thái sếp quy định)
            orderService.updateOrderStatus(id, OrderStatus.PAID);
            System.out.println(">>> ĐƠN HÀNG #" + id + " ĐÃ CẬP NHẬT TRẠNG THÁI: THÀNH CÔNG");
        } else {
            System.out.println(">>> ĐƠN HÀNG #" + id + " THANH TOÁN THẤT BẠI HOẶC BỊ HỦY");
        }

        // MoMo yêu cầu mình trả về 204 hoặc 200 để xác nhận đã nhận tin
        return ResponseEntity.noContent().build(); 
        
    } catch (Exception e) {
        e.printStackTrace();
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
    }
}
}