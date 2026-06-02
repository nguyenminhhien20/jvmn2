package com.rainbowforest.orderservice.controller;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.util.ArrayList;
import java.util.List;

import jakarta.servlet.http.Cookie;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;

import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import com.rainbowforest.orderservice.domain.Item;
import com.rainbowforest.orderservice.domain.Order;
import com.rainbowforest.orderservice.domain.OrderStatus; // THÊM IMPORT NÀY
import com.rainbowforest.orderservice.domain.Product;
import com.rainbowforest.orderservice.domain.User;
import com.rainbowforest.orderservice.feignclient.UserClient;
import com.rainbowforest.orderservice.service.CartService;
import com.rainbowforest.orderservice.service.OrderService;

@SpringBootTest
@AutoConfigureMockMvc
class OrderControllerTest {

    private static final String PRODUCT_NAME = "test";
    private static final Long PRODUCT_ID = 5L;
    private static final Long USER_ID = 1L;
    private static final String USER_NAME = "Test";
    private static final String CART_ID = "1";

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private UserClient userClient;

    @MockBean
    private OrderService orderService;

    @MockBean
    private CartService cartService;

    @BeforeEach
    void setup() {
    }

    @Test
    void save_order_controller_should_return201_when_valid_request() throws Exception {

        // given
        Product product = new Product();
        product.setId(PRODUCT_ID);
        product.setProductName(PRODUCT_NAME);

        User user = new User();
        user.setUserName(USER_NAME);

        Item item = new Item();
        item.setProduct(product);
        item.setQuantity(1);

        List<Item> cart = new ArrayList<>();
        cart.add(item);

        Order order = new Order();
        order.setItems(cart);
        order.setUser(user);
        // THÊM DÒNG NÀY: Để tránh lỗi Null khi chạy test
        order.setStatus(OrderStatus.PAYMENT_EXPECTED); 

        Cookie cookie = new Cookie("cartId", CART_ID);

        // when
        when(cartService.getAllItemsFromCart(CART_ID)).thenReturn(cart);
        when(userClient.getUserById(USER_ID)).thenReturn(user);
        when(orderService.saveOrder(any(Order.class))).thenReturn(order);

        // then
        mockMvc.perform(post("/order/{userId}", USER_ID).cookie(cookie))
                .andExpect(status().isCreated())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.items").isArray());

        verify(orderService, times(1)).saveOrder(any(Order.class));
        verifyNoMoreInteractions(orderService);
    }
}