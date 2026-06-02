package com.rainbowforest.userservice.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.rainbowforest.userservice.entity.User;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    // Tìm theo username (cho login truyền thống)
    Optional<User> findByUserName(String userName);

    // Tìm theo email (cho login Google)
    Optional<User> findByEmail(String email);

    // Tìm theo Google ID để định danh chính xác tài khoản Google
    Optional<User> findByGoogleId(String googleId);
}