package com.introvertz_solution.Vehicle_rental_management.service;

import com.introvertz_solution.Vehicle_rental_management.entity.Orders;
import com.introvertz_solution.Vehicle_rental_management.repository.OrderRepo;
import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;

@Service
public class OrderEmbeddingService {
    @Autowired
    OrderRepo orderRepo;

    @Autowired
    VectorStore vectorStore;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public int indexOrders(){
        jdbcTemplate.update(
                "DELETE FROM vector_store WHERE metadata ->> 'source' = ?",
                "orders"
        );
        List<Orders> orders =orderRepo.findAll();
        List<Document> documents=orders.stream()
                .map(order-> {
                    String content = """
                            Order ID:%s
                            Customer: %s
                            Vehicle:%s
                            City:%s
                            Taluk:%s
                            District:%s
                            Street:%s
                            """.formatted(
                            order.getOrderId(),
                            order.getCustomer(),
                            order.getVehicle(),
                            order.getCity(),
                            order.getTaluk(),
                            order.getDistrict(),
                            order.getStreet()
                    );

                    return Document.builder()
                            .id(java.util.UUID.nameUUIDFromBytes(
                                    ("order-" + order.getOrderId())
                                            .getBytes(StandardCharsets.UTF_8))
                                    .toString())
                            .text(content)
                            .metadata(Map.of("source","orders",
                                    "orderId",order.getOrderId()
                            ))
                            .build();
                })
                .toList();
        if(!documents.isEmpty()){
            vectorStore.add(documents);
        }
        return documents.size();
    }
}
