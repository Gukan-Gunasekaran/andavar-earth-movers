package com.introvertz_solution.Vehicle_rental_management.config;

import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.password.NoOpPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableWebSecurity
public class SecurityConfiguration {
       @Bean
       public SecurityFilterChain securityFilterChain(HttpSecurity http)
           throws Exception{
           http
                   .cors(Customizer.withDefaults())
                   .csrf(csrf->csrf.disable())
                   .authorizeHttpRequests(auth -> auth
                           .requestMatchers("/order/save","/order/get")
                           .permitAll()
                           .requestMatchers("/login")
                                   .hasRole("ADMIN")
                           .anyRequest().authenticated()

                   )
                   .formLogin(form-> form
                           .loginProcessingUrl("/login")
                           .usernameParameter("username")
                           .passwordParameter("password")
                           .successHandler((request,response,authentication)->{
                               response.setStatus(200);
                               response.setContentType("application/json");
                               response.getWriter().write("{\"message\":\"Login succesful\"}");
                           })
                           .failureHandler((request, response, exception) -> {
                               response.setStatus(401);
                               response.setContentType("application/json");
                               response.getWriter().write( "{\"message\":\"Invalid email or password\"}");
                           })
                           .permitAll()
                   )
                   .exceptionHandling(exception -> exception
                           .authenticationEntryPoint((request, response, authException) -> {
                               response.sendError(HttpServletResponse.SC_UNAUTHORIZED,
                                       "Authentication required");
                           })
                   )
                   .logout(logout -> logout
                           .logoutUrl("/logout")
                           .logoutSuccessHandler((request, response, authentication) -> {
                               response.setStatus(200);
                           })
                   );
           return http.build();
       }

       @Bean
       public CorsConfigurationSource corsConfigurationSource(){
           CorsConfiguration config=new CorsConfiguration();

           config.setAllowedOrigins(
                   List.of("http://localhost:5173","https://andavar-earth-movers.vercel.app")
           );
           config.setAllowedMethods(
                   List.of("GET","POST","PUT","DELETE","PATCH","OPTIONS")
           );
           config.setAllowedHeaders(List.of("*"));
           config.setAllowCredentials(true);
           UrlBasedCorsConfigurationSource source=new UrlBasedCorsConfigurationSource();
           source.registerCorsConfiguration("/**",config);
           return source;
       }
    @Bean
    public PasswordEncoder passwordEncoder() {
        return NoOpPasswordEncoder.getInstance();
    }

}
