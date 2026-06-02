package com.rainbowforest.orderservice.service;

import com.rainbowforest.orderservice.domain.Order;
import com.rainbowforest.orderservice.domain.OrderStatus; // THÊM IMPORT NÀY
import com.rainbowforest.orderservice.repository.OrderRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class OrderServiceTests {

    private final Long ORDER_ID = 1L;
    // SỬA TẠI ĐÂY: Đổi String thành OrderStatus
    private final OrderStatus ORDER_STATUS = OrderStatus.PAYMENT_EXPECTED;

    private Order order;

    @Mock
    private OrderRepository orderRepository;

    @InjectMocks
    private OrderServiceImpl orderService;

    @BeforeEach
    void setUp() {
        order = new Order();
        order.setId(ORDER_ID);
        order.setStatus(ORDER_STATUS); // Bây giờ đã khớp kiểu dữ liệu
    }

    @Test
    void save_order_test() {
        when(orderRepository.save(any(Order.class))).thenReturn(order);

        Order created = orderService.saveOrder(order);

        assertEquals(ORDER_ID, created.getId());
        assertEquals(ORDER_STATUS, created.getStatus()); // So sánh Enum với Enum

        verify(orderRepository, times(1)).save(any(Order.class));
        verifyNoMoreInteractions(orderRepository);
    }
}