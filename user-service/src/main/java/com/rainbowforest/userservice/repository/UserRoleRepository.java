package com.rainbowforest.userservice.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.rainbowforest.userservice.entity.UserRole;
import java.util.Optional;

@Repository
public interface UserRoleRepository extends JpaRepository<UserRole, Long> {
    // Tìm role theo tên (ví dụ: ROLE_USER)
    Optional<UserRole> findByRoleName(String roleName);
}