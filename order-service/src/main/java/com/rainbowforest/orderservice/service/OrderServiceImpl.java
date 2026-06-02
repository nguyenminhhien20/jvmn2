package com.rainbowforest.orderservice.service;

import com.rainbowforest.orderservice.domain.Item;
import com.rainbowforest.orderservice.domain.Order;
import com.rainbowforest.orderservice.domain.OrderStatus;
import com.rainbowforest.orderservice.domain.User;
import com.rainbowforest.orderservice.feignclient.UserClient;
import com.rainbowforest.orderservice.repository.OrderRepository;
import com.rainbowforest.orderservice.utilities.OrderUtilities;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;


import java.time.LocalDate;
import java.util.*;

@Service
@Transactional 
public class OrderServiceImpl implements OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private CartService cartService;

    @Autowired
    private UserClient userClient;

    @Override
    public List<Order> findAll() {
        return orderRepository.findAll();
    }

    @Override
    public void deleteOrder(Long id) {
        orderRepository.deleteById(id);
    }

    @Override
    public Order saveOrder(Order order) {
        return orderRepository.save(order);
    }

    @Override
    public Order processCheckout(Long userId, String cartId) {
        List<Item> cart = cartService.getAllItemsFromCart(cartId);
        
        if (cart == null || cart.isEmpty()) {
            throw new RuntimeException("Giỏ hàng đang trống!");
        }

        User user = userClient.getUserById(userId);
        if (user == null) {
            throw new RuntimeException("Không tìm thấy thông tin người dùng!");
        }

        Order order = new Order();
        order.setUser(user);
        order.setItems(cart);
        order.setTotal(OrderUtilities.countTotalPrice(cart));
        order.setOrderedDate(LocalDate.now());
        order.setStatus(OrderStatus.PAYMENT_EXPECTED);

        Order savedOrder = orderRepository.save(order);
        cartService.deleteCart(cartId);

        return savedOrder;
    }

    @Override
    public Order updateOrderStatus(Long orderId, OrderStatus newStatus) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy đơn hàng mã: " + orderId));
        
        order.setStatus(newStatus);
        return orderRepository.save(order);
    }

    // ============================================================
    // LOGIC TẠO THANH TOÁN MOMO SANDBOX
    // ============================================================
@Override
public String createMomoPayment(Long orderId) {
    try {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy đơn hàng: " + orderId));

        // 1. Cấu hình MoMo
        String partnerCode = "MOMO";
        String accessKey = "F8BBA842ECF85";
        String secretKey = "K951B6PE1waDMi640xX08PD3vg6EkVlz";
        String orderInfo = "Thanh toan don hang #" + order.getId();
        
        // Frontend redirect sau khi thanh toán xong
        String redirectUrl = "http://localhost:5173/order-history"; 

        // 🔥 QUAN TRỌNG: Thay link localhost bằng link Ngrok của bạn
        // MoMo sẽ gọi ngầm vào link này để cập nhật DB
        String ipnUrl = "https://slimness-flame-neglector.ngrok-free.dev/api/orders/momo-ipn";
        
        String amount = String.valueOf(order.getTotal().setScale(0, java.math.RoundingMode.HALF_UP).toBigInteger());
        
        // Tạo ID giao dịch duy nhất để tránh trùng lặp đơn hàng cũ của MoMo
        String mOrderId = order.getId() + "T" + System.currentTimeMillis();
        String requestId = String.valueOf(System.currentTimeMillis());
        String requestType = "captureWallet";
        String extraData = "";

        // 2. Ký tên (Signature) theo chuẩn MoMo
        String rawSignature = "accessKey=" + accessKey + "&amount=" + amount + "&extraData=" + extraData + 
                             "&ipnUrl=" + ipnUrl + "&orderId=" + mOrderId + "&orderInfo=" + orderInfo + 
                             "&partnerCode=" + partnerCode + "&redirectUrl=" + redirectUrl + 
                             "&requestId=" + requestId + "&requestType=" + requestType;
        
        String signature = hmacSha256(rawSignature, secretKey);

        // 3. Đóng gói Body gửi sang MoMo
        Map<String, Object> requestBody = new HashMap<>();
        requestBody.put("partnerCode", partnerCode);
        requestBody.put("accessKey", accessKey);
        requestBody.put("requestId", requestId);
        requestBody.put("amount", amount);
        requestBody.put("orderId", mOrderId);
        requestBody.put("orderInfo", orderInfo);
        requestBody.put("redirectUrl", redirectUrl);
        requestBody.put("ipnUrl", ipnUrl);
        requestBody.put("extraData", extraData);
        requestBody.put("requestType", requestType);
        requestBody.put("signature", signature);
        requestBody.put("lang", "vi");

        // 4. Gọi API MoMo Sandbox
        RestTemplate restTemplate = new RestTemplate();
        try {
            ResponseEntity<Map> response = restTemplate.postForEntity(
                    "https://test-payment.momo.vn/v2/gateway/api/create", 
                    requestBody, 
                    Map.class);

            if (response.getBody() != null && response.getBody().containsKey("payUrl")) {
                return (String) response.getBody().get("payUrl");
            } else {
                return "ERROR: " + response.getBody().get("message");
            }
        } catch (org.springframework.web.client.HttpStatusCodeException e) {
            System.err.println(">>> MOMO REJECTED: " + e.getResponseBodyAsString());
            return "ERROR: MoMo từ chối. Kiểm tra Log hệ thống!";
        }

    } catch (Exception e) {
        e.printStackTrace();
        return "ERROR: " + e.getMessage();
    }
}
    // HÀM QUAN TRỌNG NHẤT: Ký HMAC SHA256 (Phải có cái này mới chạy được)
   private String hmacSha256(String data, String key) {
        try {
            // Khởi tạo thuật toán HmacSHA256 với Secret Key
            javax.crypto.spec.SecretKeySpec secretKeySpec = new javax.crypto.spec.SecretKeySpec(
                    key.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256");
            
            javax.crypto.Mac mac = javax.crypto.Mac.getInstance("HmacSHA256");
            mac.init(secretKeySpec);
            
            // Thực hiện ký dữ liệu
            byte[] rawHmac = mac.doFinal(data.getBytes(java.nio.charset.StandardCharsets.UTF_8));
            
            // Chuyển đổi mảng byte sang chuỗi Hex (Thập lục phân)
            java.util.Formatter formatter = new java.util.Formatter();
            for (byte b : rawHmac) {
                formatter.format("%02x", b);
            }
            String result = formatter.toString();
            formatter.close();
            return result;
            
        } catch (Exception e) {
            throw new RuntimeException("Lỗi khi tạo chữ ký HmacSHA256: " + e.getMessage());
        }
    }
}