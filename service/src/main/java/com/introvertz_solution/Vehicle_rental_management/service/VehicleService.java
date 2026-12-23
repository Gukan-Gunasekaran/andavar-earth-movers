package com.introvertz_solution.Vehicle_rental_management.service;

import com.introvertz_solution.Vehicle_rental_management.entity.Vehicles;
import com.introvertz_solution.Vehicle_rental_management.repository.VehicleRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

@Service
public class VehicleService {
    @Autowired
    VehicleRepo vehicleRepo;

    private final String uploadDir="D:/vehicles/";

    public List<Vehicles> getAllVehicles(){
        return vehicleRepo.findAll();
    }

    public Vehicles saveVehicle(String name, BigDecimal price, String category, MultipartFile image) throws IOException {
        if(image==null || image.isEmpty()){
            throw  new IllegalArgumentException("Image is required");
        }
        String extention= StringUtils.getFilenameExtension(image.getOriginalFilename());
        String imageName = UUID.randomUUID()+"."+extention;
        Path uploadPath = Paths.get(uploadDir);

        Files.createDirectories(uploadPath);

        Path filePath=uploadPath.resolve(imageName);
        image.transferTo(filePath);

        Vehicles vehicle=new Vehicles();
        vehicle.setName(name);
        vehicle.setPrice(price);
        vehicle.setCategory(category);
        vehicle.setImage(imageName);
        return vehicleRepo.save(vehicle);

    }

    public boolean deleteOrder(Long vid){
        if(vehicleRepo.existsById(vid)){
            vehicleRepo.deleteById(vid);
            return true;
        }
        return false;
    }
}
