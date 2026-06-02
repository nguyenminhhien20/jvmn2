package com.rainbowforest.userservice.service;

import com.rainbowforest.userservice.entity.User;
import com.rainbowforest.userservice.entity.UserRole;
import com.rainbowforest.userservice.repository.UserRepository;
import com.rainbowforest.userservice.repository.UserRoleRepository;
import com.rainbowforest.userservice.repository.UserDetailsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserDetailsRepository userDetailsRepository; 

    @Autowired
    private UserRoleRepository userRoleRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder; 

    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public User getUserById(Long id) {
        // Sửa lỗi gạch đỏ ở 'id' bằng cách dùng .orElse(null) 
        // vì findById trả về Optional<User>
        return userRepository.findById(id).orElse(null);
    }

    @Override
    public User getUserByName(String userName) {
        // Sửa lỗi gạch đỏ: Đảm bảo UserRepository đã khai báo findByUserName trả về Optional
        // Thêm .orElse(null) để khớp với kiểu trả về User của method này
        return userRepository.findByUserName(userName).orElse(null);
    }

    @Override
    public User saveUser(User user) {
        user.setActive(1);

        // Kiểm tra mật khẩu không trống trước khi mã hóa (hỗ trợ Login Google password = null)
        if (user.getUserPassword() != null && !user.getUserPassword().isEmpty()) {
            user.setUserPassword(passwordEncoder.encode(user.getUserPassword()));
        }

        if (user.getRole() != null && user.getRole().getId() != null) {
            UserRole existingRole = userRoleRepository.findById(user.getRole().getId()).orElse(null);
            user.setRole(existingRole);
        } else {
            // Sửa lỗi gạch đỏ ở 'findUserRoleByRoleName': 
            // Đổi tên hàm thành findByRoleName (đúng chuẩn Spring Data JPA)
            UserRole defaultRole = userRoleRepository.findByRoleName("ROLE_USER").orElse(null);
            user.setRole(defaultRole);
        }

        return userRepository.save(user);
    }
}