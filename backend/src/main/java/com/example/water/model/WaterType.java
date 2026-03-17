package com.example.water.model;

import jakarta.persistence.*;

@Entity
@Table(name = "water_type")
public class WaterType {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name; // e.g., 20L Can
    private int liters;
    private double pricePerLiter;
    @Column(nullable = false)
    private String category; // DOMESTIC or INDUSTRIAL

    public WaterType() {}
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public int getLiters() { return liters; }
    public void setLiters(int liters) { this.liters = liters; }
    public double getPricePerLiter() { return pricePerLiter; }
    public void setPricePerLiter(double pricePerLiter) { this.pricePerLiter = pricePerLiter; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
}
