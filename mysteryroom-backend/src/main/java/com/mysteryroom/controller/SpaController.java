package com.mysteryroom.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * Controller to forward HTML5 client-side SPA routes to index.html.
 * This guarantees direct navigation and browser refresh on routes like
 * /cases, /investigation/1, etc. resolve seamlessly without throwing NoResourceFoundException.
 */
@Controller
public class SpaController {

    @GetMapping(value = {
        "/cases",
        "/cases/**",
        "/investigation/**",
        "/dashboard/**",
        "/accuse/**",
        "/result/**",
        "/history",
        "/history/**",
        "/login",
        "/register"
    })
    public String forwardToSpa() {
        return "forward:/index.html";
    }
}
