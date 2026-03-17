package com.example.water.controller;

import com.example.water.model.OrderEntity;
import com.example.water.model.Payment;
import com.example.water.model.User;
import com.example.water.model.WaterType;
import com.example.water.repository.OrderRepository;
import com.example.water.repository.UserRepository;
import com.example.water.repository.WaterTypeRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    private final UserRepository userRepository;
    private final OrderRepository orderRepository;
    private final WaterTypeRepository waterTypeRepository;

    public OrderController(UserRepository userRepository, OrderRepository orderRepository, WaterTypeRepository waterTypeRepository) {
        this.userRepository = userRepository;
        this.orderRepository = orderRepository;
        this.waterTypeRepository = waterTypeRepository;
    }

    private Optional<User> findUserFromToken(String token) {
        if (token == null) return Optional.empty();
        return userRepository.findByToken(token);
    }

    @PostMapping("/place")
    public ResponseEntity<?> placeOrder(@RequestHeader("X-Auth-Token") String token, @RequestBody Map<String,String> body) {
        Optional<User> ou = findUserFromToken(token);
        if (ou.isEmpty()) return ResponseEntity.status(401).body(Map.of("error","Unauthorized"));
        User u = ou.get();
        String deliveryDateStr = body.get("deliveryDate");
        if (deliveryDateStr == null || deliveryDateStr.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Delivery date is required."));
        }
        LocalDate deliveryDate;
        try {
            deliveryDate = LocalDate.parse(deliveryDateStr);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid delivery date format. Use yyyy-MM-dd."));
        }
        int liters;
        try {
            liters = Integer.parseInt(body.getOrDefault("liters","20"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid liters value."));
        }
        Long waterTypeId;
        try {
            waterTypeId = Long.parseLong(body.getOrDefault("waterTypeId","0"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Invalid water type."));
        }
        Optional<WaterType> wt = waterTypeRepository.findById(waterTypeId);
        double pricePerLiter = wt.map(WaterType::getPricePerLiter).orElse(20.0);
        if (wt.isPresent() && "DOMESTIC".equals(wt.get().getCategory())) {
            pricePerLiter *= 1.05; // 5% more for domestic
        }
        double total = pricePerLiter * liters;
        OrderEntity o = new OrderEntity();
        o.setUser(u);
        o.setWaterType(wt.orElse(null));
        o.setLiters(liters);
        o.setTotalPrice(total);
        o.setDeliveryDate(deliveryDate);
        o.setSlot(body.get("slot"));
        o.setStatus("Placed");
        orderRepository.save(o);
        // Simulate payment success
        Payment p = new Payment();
        p.setOrder(o);
        p.setAmount(total);
        p.setStatus("Success");
        // directly update order to Confirmed
        o.setStatus("Confirmed");
        orderRepository.save(o);
        return ResponseEntity.ok(Map.of("orderId", o.getId(), "status", o.getStatus()));
    }

    @GetMapping("/my")
    public ResponseEntity<?> myOrders(@RequestHeader("X-Auth-Token") String token) {
        Optional<User> ou = findUserFromToken(token);
        if (ou.isEmpty()) return ResponseEntity.status(401).body(Map.of("error","Unauthorized"));
        List<OrderEntity> list = orderRepository.findByUser(ou.get());
        return ResponseEntity.ok(list);
    }

    @GetMapping("/types")
    public ResponseEntity<?> waterTypes() {
        return ResponseEntity.ok(waterTypeRepository.findAll());
    }
}
