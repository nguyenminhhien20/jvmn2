package com.rainbowforest.userservice.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "users_details")
@Getter 
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "first_name", nullable = true, length = 50) // Sửa thành true để login Google xong bổ sung sau
    private String firstName;

    @Column(name = "last_name", nullable = true, length = 50) // Sửa thành true
    private String lastName;

    // GIỮ LẠI: Nhưng có thể để trống nếu đã lưu ở bảng User
    @Column(name = "email", nullable = true, unique = true, length = 50)
    private String email;

    @Column(name = "phone_number", length = 15)
    private String phoneNumber;

    @Column(name = "street", length = 30)
    private String street;

    @Column(name = "street_number", length = 10)
    private String streetNumber;

    @Column(name = "zip_code", length = 6)
    private String zipCode;

    @Column(name = "locality", length = 30)
    private String locality;

    @Column(name = "country", length = 30)
    private String country;

    @OneToOne(mappedBy = "userDetails")
    @JsonIgnore
    private User user;
}