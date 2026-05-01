package com.vitaplatz;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing
public class VitaplatzApplication {
    public static void main(String[] args) {
        SpringApplication.run(VitaplatzApplication.class, args);
    }
}
