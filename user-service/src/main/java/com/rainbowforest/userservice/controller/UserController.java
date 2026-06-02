package com.rainbowforest.userservice.controller;

import com.rainbowforest.userservice.entity.User;
import com.rainbowforest.userservice.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.ArrayList;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = {"http://localhost:5173", "http://127.0.0.1:5173"}, allowCredentials = "true")
public class UserController {

    @Autowired
    private UserService userService;

    // Sử dụng PasswordEncoder để so khớp mật khẩu đã mã hóa
    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> payload) {
        try {
            String username = payload.get("userName");
            String password = payload.get("userPassword");

            // LOG 1: Kiểm tra dữ liệu React gửi lên có đúng Key không
            System.out.println(">>> [LOGIN ATTEMPT] User: " + username + " | Pass nhận được: " + password);

            if (username == null || password == null) {
                return new ResponseEntity<>("Dữ liệu gửi lên bị thiếu (userName hoặc userPassword)!", HttpStatus.BAD_REQUEST);
            }

            User user = userService.getUserByName(username);
            
            if (user != null) {
                // LOG 2: Kiểm tra xem User có tồn tại và Pass trong DB trông như thế nào
                System.out.println(">>> [DB CHECK] Tìm thấy User: " + user.getUserName());
                System.out.println(">>> [DB CHECK] Mật khẩu mã hóa trong DB: " + user.getUserPassword());
                
                // So khớp mật khẩu thô và mật khẩu BCrypt
                if (passwordEncoder.matches(password, user.getUserPassword())) {
                    System.out.println(">>> [SUCCESS] Đăng nhập thành công!");
                    
                    Map<String, Object> response = new HashMap<>();
                    response.put("id", user.getId());
                    response.put("userName", user.getUserName());
                    response.put("role", user.getRole() != null ? user.getRole().getRoleName() : "ROLE_USER");
                    response.put("status", "success");
                    
                    return new ResponseEntity<>(response, HttpStatus.OK);
                } else {
                    // LOG 3: Nếu chạy vào đây là do mật khẩu trong DB chưa được mã hóa hoặc nhập sai
                    System.out.println(">>> [FAILED] Mật khẩu không khớp! (Có thể do pass trong DB chưa được mã hóa BCrypt)");
                }
            } else {
                System.out.println(">>> [FAILED] Không tìm thấy Username này trong hệ thống!");
            }
            
            return new ResponseEntity<>("Sai tài khoản hoặc mật khẩu!", HttpStatus.UNAUTHORIZED);
        } catch (Exception e) {
            e.printStackTrace(); 
            return new ResponseEntity<>("Lỗi xử lý nội bộ: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PostMapping("/registration")
    public ResponseEntity<?> register(@RequestBody User user) {
        try {
            System.out.println(">>> [REGISTER] Đang tạo tài khoản mới cho: " + user.getUserName());
            
            // BẮT BUỘC: Mã hóa mật khẩu trước khi lưu để hàm login.matches() chạy đúng
            String encodedPassword = passwordEncoder.encode(user.getUserPassword());
            user.setUserPassword(encodedPassword);
            
            User savedUser = userService.saveUser(user);
            return new ResponseEntity<>(savedUser, HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>("Lỗi đăng ký: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PostMapping("/google")
    public ResponseEntity<?> googleLogin(@RequestBody Map<String, String> payload) {
        try {
            String accessToken = payload.get("accessToken");
            System.out.println(">>> [GOOGLE] Nhận Token: " + accessToken);

            Map<String, Object> response = new HashMap<>();
            response.put("userName", "Google User");
            response.put("status", "success");
            return new ResponseEntity<>(response, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/all")
    public ResponseEntity<List<Map<String, Object>>> getAllUsers() {
        List<User> users = userService.getAllUsers();
        List<Map<String, Object>> result = new ArrayList<>();
        if (users != null) {
            for (User u : users) {
                Map<String, Object> map = new HashMap<>();
                map.put("id", u.getId());
                map.put("userName", u.getUserName());
                result.add(map);
            }
        }
        return new ResponseEntity<>(result, HttpStatus.OK);
    }
}