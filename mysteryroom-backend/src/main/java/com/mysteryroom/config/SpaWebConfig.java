package com.mysteryroom.config;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.boot.autoconfigure.web.servlet.error.ErrorViewResolver;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpStatus;
import org.springframework.web.servlet.ModelAndView;

import java.util.Collections;
import java.util.Map;

/**
 * Single Page Application (SPA) Web Configuration.
 * Forwards HTML5 client-side routes (e.g. /cases, /dashboard/1) to /index.html
 * so refreshing or direct navigation works seamlessly.
 */
@Configuration
public class SpaWebConfig {

    @Bean
    public ErrorViewResolver customErrorViewResolver() {
        return (HttpServletRequest request, HttpStatus status, Map<String, Object> model) -> {
            if (status == HttpStatus.NOT_FOUND) {
                String path = request.getRequestURI();
                // Never forward API or H2 console calls to index.html
                if (!path.startsWith("/api") && !path.startsWith("/h2-console")) {
                    return new ModelAndView("forward:/index.html", Collections.emptyMap(), HttpStatus.OK);
                }
            }
            return null;
        };
    }
}
