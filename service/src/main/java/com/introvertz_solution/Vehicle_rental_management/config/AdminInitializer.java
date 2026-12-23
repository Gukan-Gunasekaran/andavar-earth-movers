package com.introvertz_solution.Vehicle_rental_management.config;


import com.introvertz_solution.Vehicle_rental_management.entity.Users;
import com.introvertz_solution.Vehicle_rental_management.repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class AdminInitializer implements CommandLineRunner {

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {

        if (userRepo.findByUsername("naveen@gmail.com").isEmpty()) {

            Users admin = new Users();

            admin.setUsername("naveen@gmail.com");
            admin.setPassword(passwordEncoder.encode("vijayan143@"));
            admin.setRole("ADMIN");
            admin.setName("Naveen G");
            userRepo.save(admin);
        }
    }
}
