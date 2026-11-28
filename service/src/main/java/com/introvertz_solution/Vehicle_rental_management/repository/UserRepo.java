package com.introvertz_solution.Vehicle_rental_management.repository;

import com.introvertz_solution.Vehicle_rental_management.entity.Users;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepo extends JpaRepository<Users,Long> {
    Optional<Users> findByUsername(String username);
}
