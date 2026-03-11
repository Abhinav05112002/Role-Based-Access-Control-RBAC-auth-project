package com.auth.rbac_backend.mapper;

import com.auth.rbac_backend.dto.RegisterRequest;
import com.auth.rbac_backend.entity.User;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {

    public User toEntity(RegisterRequest request) {
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setRole(request.getRole());

        return user;
    }
}