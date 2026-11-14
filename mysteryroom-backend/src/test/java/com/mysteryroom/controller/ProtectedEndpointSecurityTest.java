package com.mysteryroom.controller;

import com.mysteryroom.repository.UserRepository;
import com.mysteryroom.security.JwtUtils;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@DisplayName("Security Integration Tests: Protected Endpoints")
class ProtectedEndpointSecurityTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    @DisplayName("GET /api/cases without Authorization header must return 401 Unauthorized")
    void testGetCasesUnauthenticatedReturns401() throws Exception {
        mockMvc.perform(get("/api/cases"))
            .andExpect(status().isUnauthorized());
    }

    @Test
    @DisplayName("GET /api/investigations/my without Authorization header must return 401 Unauthorized")
    void testGetHistoryUnauthenticatedReturns401() throws Exception {
        mockMvc.perform(get("/api/investigations/my"))
            .andExpect(status().isUnauthorized());
    }
}
