package com.introvertz_solution.Vehicle_rental_management.controller;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins ={"http://localhost:5173","https://andavar-earth-movers.vercel.app"})
@RequestMapping("/ai")
public class AIController {
    private final ChatClient chatClient;

    public AIController(ChatClient.Builder builder){
        this.chatClient=builder.build();
    }

    @GetMapping("/chat")
    public String chat(@RequestParam String message){
        return chatClient.prompt()
                .user(message)
                .call()
                .content();
    }
}
