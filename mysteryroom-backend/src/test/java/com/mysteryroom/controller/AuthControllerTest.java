package com.mysteryroom.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.mysteryroom.dto.AuthResponse;
import com.mysteryroom.dto.LoginRequest;
import com.mysteryroom.dto.RegisterRequest;
import com.mysteryroom.security.JwtAuthenticationFilter;
import com.mysteryroom.security.JwtUtils;
import com.mysteryroom.security.UserDetailsServiceImpl;
import com.mysteryroom.service.AuthService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(controllers = AuthController.class)
@AutoConfigureMockMvc(addFilters = false) // Disable security filters to isolate controller endpoint logic
@DisplayName("AuthController MockMvc Tests")
class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private AuthService authService;

    @MockBean
    private JwtUtils jwtUtils;

    @MockBean
    private UserDetailsServiceImpl userDetailsService;

    @MockBean
    private JwtAuthenticationFilter jwtAuthenticationFilter;

    @Test
    @DisplayName("POST /api/auth/register should create user and return 201")
    void testRegisterSuccess() throws Exception {
        RegisterRequest request = new RegisterRequest("testuser", "test@bureau.org", "secretpassword123");
        AuthResponse response = new AuthResponse("jwt-token-sample", 1L, "testuser", "test@bureau.org", "PLAYER");

        when(authService.register(any(RegisterRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.token").value("jwt-token-sample"))
            .andExpect(jsonPath("$.username").value("testuser"))
            .andExpect(jsonPath("$.role").value("PLAYER"));
    }

    @Test
    @DisplayName("POST /api/auth/login should authenticate and return 200")
    void testLoginSuccess() throws Exception {
        LoginRequest request = new LoginRequest("testuser", "secretpassword123");
        AuthResponse response = new AuthResponse("jwt-token-sample", 1L, "testuser", "test@bureau.org", "PLAYER");

        when(authService.login(any(LoginRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.token").value("jwt-token-sample"))
            .andExpect(jsonPath("$.username").value("testuser"));
    }

    @Test
    @DisplayName("POST /api/auth/register with invalid data should return 400 Bad Request")
    void testRegisterValidationFailure() throws Exception {
        RegisterRequest request = new RegisterRequest("", "invalid-email", "12"); // Blank username, bad email, short pass

        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andExpect(status().isBadRequest());
    }
}
