package com.rainbowforest.userservice.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.rainbowforest.userservice.entity.UserDetails;
import java.util.Optional;

@Repository
public interface UserDetailsRepository extends JpaRepository<UserDetails, Long> {
    // Thêm hàm này để tìm kiếm chi tiết người dùng qua email nếu cần
    Optional<UserDetails> findByEmail(String email);
}