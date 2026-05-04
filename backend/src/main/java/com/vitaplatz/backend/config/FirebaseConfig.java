package com.vitaplatz.backend.config;

import org.springframework.context.annotation.Configuration;
import javax.annotation.PostConstruct;
import java.io.IOException;

@Configuration
public class FirebaseConfig {
    @PostConstruct
    public void init() throws IOException {
        // Firebase Admin SDK initialization logic here
    }
}
