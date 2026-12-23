package com.introvertz_solution.Vehicle_rental_management.controller;

import com.introvertz_solution.Vehicle_rental_management.service.OrderEmbeddingService;
import com.introvertz_solution.Vehicle_rental_management.service.RAGChatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/rag")
@CrossOrigin(origins ={"http://localhost:5173","https://andavar-earth-movers.vercel.app"})
public class RAGController {

    @Autowired
    OrderEmbeddingService orderEmbeddingService;

    @Autowired
    RAGChatService ragChatService;

    @PostMapping("/index-orders")
    public Map<String,Object> indexOrders(){
        int count=orderEmbeddingService.indexOrders();
        return Map.of(
                "message","Orders indexed successfully",
                "indexedCount",count
        );
    }

    @PostMapping("/ask")
    public Map<String,Object> ask(@RequestBody Map<String,String> body){
        String question =body.get("question");
        String answer=ragChatService.askQuestion(question);
        return Map.of("answer",answer);
    }
}
