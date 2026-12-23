package com.introvertz_solution.Vehicle_rental_management.controller;

import com.introvertz_solution.Vehicle_rental_management.entity.Vehicles;
import com.introvertz_solution.Vehicle_rental_management.service.VehicleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/vehicle")
@CrossOrigin(origins ={"http://localhost:5173","https://andavar-earth-movers.vercel.app"})
public class VehicleController {

    @Autowired
    VehicleService vehicleService;

    @GetMapping("/getall")
    public List<Vehicles> getVehicles(){
        return vehicleService.getAllVehicles();
    }

    @PostMapping(value = "/save",consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> saveVehicle(@RequestParam("name") String name,
                                         @RequestParam("category") String category,
                                         @RequestParam("price") BigDecimal price,
                                         @RequestParam("image") MultipartFile image){
        try {
            vehicleService.saveVehicle(name,price,category,image);
            return ResponseEntity.ok("vehicle saved successfully");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(e.getMessage());
        }
    }

    @DeleteMapping("/delete/{vid}")
    public ResponseEntity<?> deleteVehicle(@PathVariable Long vid){
        boolean deleted=vehicleService.deleteOrder(vid);
        if(deleted){
            return ResponseEntity.ok("order deleted");
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body("order wasn't available"+ vid);
    }
}
