package com.vitaplatz.backend.config;

import com.vitaplatz.backend.domain.User;
import com.vitaplatz.backend.domain.Post;
import com.vitaplatz.backend.repository.UserRepository;
import com.vitaplatz.backend.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PostRepository postRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            // Seed Admin User
            User admin = User.builder()
                    .name("Yusuf Tekmil")
                    .email("yusuftekmil.YT@gmail.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role("ROLE_ADMIN")
                    .profileImage("https://ui-avatars.com/api/?name=Yusuf+Tekmil")
                    .build();
            userRepository.save(admin);

            // Seed Test User
            User user = User.builder()
                    .name("Hakan Tenisçi")
                    .email("hakan@tenis.com")
                    .password(passwordEncoder.encode("user123"))
                    .role("ROLE_USER")
                    .profileImage("https://ui-avatars.com/api/?name=Hakan")
                    .build();
            userRepository.save(user);

            // Seed Test Posts
            postRepository.save(Post.builder()
                    .content("Bugün kortlar harikaydı! 🎾")
                    .user(admin)
                    .createdAt(LocalDateTime.now())
                    .mediaType("IMAGE")
                    .mediaUrl("https://images.unsplash.com/photo-1595435064212-47993f44498a")
                    .build());

            postRepository.save(Post.builder()
                    .content("Yeni turnuva kayıtları başladı.")
                    .user(user)
                    .createdAt(LocalDateTime.now().minusHours(2))
                    .mediaType("IMAGE")
                    .mediaUrl("https://images.unsplash.com/photo-1628102424075-8472f7ed99f8")
                    .build());
            
            System.out.println("Backend Database Seeded with Java 21 Spring Boot + PostgreSQL structure!");
        }
    }
}
