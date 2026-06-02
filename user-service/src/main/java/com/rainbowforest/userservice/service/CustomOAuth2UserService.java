package com.rainbowforest.userservice.service;

import com.rainbowforest.userservice.entity.User;
import com.rainbowforest.userservice.entity.UserDetails;
import com.rainbowforest.userservice.entity.UserRole;
import com.rainbowforest.userservice.repository.UserRepository;
import com.rainbowforest.userservice.repository.UserRoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class CustomOAuth2UserService extends DefaultOAuth2UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserRoleRepository userRoleRepository;

    @Override
    public OAuth2User loadUser(OAuth2UserRequest userRequest) throws OAuth2AuthenticationException {
        // 1. Lấy thông tin user từ Google trả về
        OAuth2User oAuth2User = super.loadUser(userRequest);
        
        String email = oAuth2User.getAttribute("email");
        String googleId = oAuth2User.getAttribute("sub"); // ID duy nhất của tài khoản Google
        String name = oAuth2User.getAttribute("name");

        // 2. Kiểm tra xem user này đã tồn tại trong DB chưa (theo email hoặc googleId)
        Optional<User> userOptional = userRepository.findByEmail(email);

        if (userOptional.isEmpty()) {
            // 3. Nếu chưa có thì tạo mới hoàn toàn
            
            // Lấy Role mặc định (ROLE_USER) từ DB
            UserRole defaultRole = userRoleRepository.findByRoleName("ROLE_USER")
                    .orElseThrow(() -> new RuntimeException("Lỗi: Role ROLE_USER không tồn tại trong DB!"));

            // Tạo phần UserDetails (Hồ sơ chi tiết)
            UserDetails details = UserDetails.builder()
                    .firstName(name) // Tạm thời lấy name của Google bỏ vào đây
                    .email(email)
                    .build();

            // Tạo thực thể User chính
            User newUser = User.builder()
                    .userName(email) // Dùng email làm username cho tiện
                    .email(email)
                    .googleId(googleId)
                    .active(1)
                    .role(defaultRole)
                    .userDetails(details) // Gắn details vào user
                    .build();

            // Lưu vào MySQL
            userRepository.save(newUser);
            System.out.println("==> Đã tạo mới user từ Google: " + email);
        } else {
            // Nếu đã có rồi thì có thể cập nhật lại googleId nếu cần
            User existingUser = userOptional.get();
            if (existingUser.getGoogleId() == null) {
                existingUser.setGoogleId(googleId);
                userRepository.save(existingUser);
            }
            System.out.println("==> User " + email + " đã tồn tại, cho phép đăng nhập.");
        }

        return oAuth2User;
    }
}