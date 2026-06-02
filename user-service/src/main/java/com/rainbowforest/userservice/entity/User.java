package com.rainbowforest.userservice.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "users")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
@Getter 
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_name", nullable = false, unique = true, length = 50)
    @JsonProperty("userName")
    private String userName;

    // SỬA: nullable = true vì login Google không cần password
    @Column(name = "user_password", nullable = true, length = 255) 
    @JsonProperty("userPassword")
    private String userPassword;

    // THÊM: Email để định danh người dùng Google
    @Column(name = "email", unique = true)
    private String email;

    // THÊM: ID định danh từ Google (sub)
    @Column(name = "google_id", unique = true)
    private String googleId;

    @Column(name = "active")
    private int active;

    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "user_details_id")
    private UserDetails userDetails;

    @ManyToOne
    @JoinColumn(name = "role_id")
    private UserRole role;

    /* 
       Vì đã dùng @Getter @Setter của Lombok ở trên đầu Class 
       nên bạn có thể xóa sạch các hàm Getter/Setter thủ công bên dưới.
       Lombok sẽ tự sinh ra chúng khi bạn build dự án.
    */
}