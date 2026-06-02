package com.rainbowforest.userservice.service;

import com.rainbowforest.userservice.entity.User;
import java.util.List;

public interface UserService {
    List<User> getAllUsers();
    User getUserById(Long id);
    User getUserByName(String userName);
    User saveUser(User user); // Hàm này cực quan trọng để đăng ký
}