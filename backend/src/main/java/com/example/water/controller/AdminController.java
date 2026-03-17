package com.example.water.controller;

import com.example.water.model.OrderEntity;
import com.example.water.model.WaterType;
import com.example.water.repository.OrderRepository;
import com.example.water.repository.WaterTypeRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/admin")
public class AdminController {
    private final OrderRepository orderRepository;
    private final WaterTypeRepository waterTypeRepository;

    public AdminController(OrderRepository orderRepository, WaterTypeRepository waterTypeRepository) {
        this.orderRepository = orderRepository;
        this.waterTypeRepository = waterTypeRepository;
    }

    @GetMapping("/orders")
    public ResponseEntity<List<OrderEntity>> allOrders() {
        return ResponseEntity.ok(orderRepository.findAll());
    }

    @PutMapping("/orders/{id}/status")
    public ResponseEntity<?> updateOrderStatus(@PathVariable Long id, @RequestBody Map<String,String> body) {
        Optional<OrderEntity> oo = orderRepository.findById(id);
        if (oo.isEmpty()) return ResponseEntity.notFound().build();
        OrderEntity o = oo.get();
        o.setStatus(body.get("status"));
        orderRepository.save(o);
        return ResponseEntity.ok(Map.of("status", o.getStatus()));
    }

    @GetMapping("/water-types")
    public ResponseEntity<?> waterTypes() { return ResponseEntity.ok(waterTypeRepository.findAll()); }

    @PutMapping("/water-types/{id}")
    public ResponseEntity<?> updateWaterType(@PathVariable Long id, @RequestBody WaterType patch) {
        Optional<WaterType> ow = waterTypeRepository.findById(id);
        if (ow.isEmpty()) return ResponseEntity.notFound().build();
        WaterType w = ow.get();
        w.setPricePerLiter(patch.getPricePerLiter());
        waterTypeRepository.save(w);
        return ResponseEntity.ok(w);
    }
}
