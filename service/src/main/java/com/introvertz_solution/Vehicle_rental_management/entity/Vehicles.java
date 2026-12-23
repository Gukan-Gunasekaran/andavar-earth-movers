package com.introvertz_solution.Vehicle_rental_management.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.math.BigDecimal;

@Entity
@Table(name = "vehicles")
@Data
public class Vehicles {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long vid;
    private String name;
    private String category;
    @Column(columnDefinition = "TEXT")
    private String image;
    @Column(precision = 10,scale = 2,nullable = false)
    private BigDecimal price;
}
