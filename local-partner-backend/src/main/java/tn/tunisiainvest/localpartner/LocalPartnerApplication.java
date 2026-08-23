package tn.tunisiainvest.localpartner;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication(scanBasePackages = {"tn.tunisiainvest.localpartner", "com.tunisiainvest.chatbot"})
@EntityScan(basePackages = {"tn.tunisiainvest.localpartner.entity", "com.tunisiainvest.chatbot.model"})
@EnableJpaRepositories(basePackages = {"tn.tunisiainvest.localpartner.repository", "com.tunisiainvest.chatbot.repository"})
public class LocalPartnerApplication {
    public static void main(String[] args) { SpringApplication.run(LocalPartnerApplication.class, args); }
}
