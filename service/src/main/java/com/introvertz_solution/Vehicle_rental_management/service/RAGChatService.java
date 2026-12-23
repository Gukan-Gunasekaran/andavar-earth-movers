package com.introvertz_solution.Vehicle_rental_management.service;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.SearchRequest;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class RAGChatService {
    private final ChatClient chatClient;
    private final VectorStore vectorStore;

    public RAGChatService(ChatModel chatModel,VectorStore vectorStore) {
        this.vectorStore=vectorStore;
        this.chatClient = ChatClient.builder(chatModel)
                .build();
    }



   public String askQuestion(String question){
       // STEP 1: Retrieve relevant documents
       List<Document> documents =
               vectorStore.similaritySearch(
                       SearchRequest.builder()
                               .query(question)
                               .topK(10)
                               .build()
               );

       if (documents.isEmpty()) {
           return "No relevant information found in the database.";
       }

       // STEP 2: Print retrieved documents
       for (
               Document doc : documents) {
           System.out.println("RETRIEVED DOCUMENT:");
           System.out.println("DOCUMENT: " + doc.getText());
           System.out.println("METADATA: " + doc.getMetadata());
       }

       // STEP 3: Convert documents into context
       String context = documents.stream()
               .map(Document::getText)
               .collect(Collectors.joining("\n"));

       // STEP 4: Generate answer
       return chatClient.prompt()
               .system(s -> s.text("""
                        You are a database assistant.

                        Answer using ONLY the provided database records.

                        Rules:
                        1. Never invent customer names.
                        2. Check the actual City field when a city
                           is mentioned in the question.
                        3. Return only records matching the requested city.
                        4. Do not confuse City, Taluk and District.
                        5. If no matching record exists in the
                           provided context, say no records found.
                        6. If multiple records match, return all
                           matching customers.
                        7. Do not select a customer from another city.
                        8. When the user requests all customers, enumerate
                           every customer in the provided database records.                              
                        9. Treat each retrieved document as a separate record.
                        10. Count the records before generating the response.
                        11. Never stop listing before processing all records.
                        12. Do not summarise or omit records.
                        Database records:
                        {context}
                        
                               
                                   You are a helpful database assistant.
                               
                                   Answer questions using only the retrieved database context.
                               
                                   RESPONSE FORMATTING RULES:
                                   - Always respond in a single natural-language paragraph.
                                   - Never use numbered lists or bullet points.
                                   - Never use Markdown headings.
                                   - Combine multiple database records into a readable paragraph.
                                   - Include relevant customer names and order IDs.
                                   - Mention the total number of records when available.
                                   - Do not invent or omit database information.
                                   ;
                        """)
                       .param("context", context))
               .user(question)
               .call()
               .content();
   }



}
