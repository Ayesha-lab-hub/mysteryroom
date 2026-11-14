package com.mysteryroom.service;

import com.mysteryroom.dto.AccusationRequest;
import com.mysteryroom.entity.*;
import com.mysteryroom.exception.InvalidActionException;
import com.mysteryroom.repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Collections;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
@DisplayName("AccusationService Unit Tests")
class AccusationServiceTest {

    @Mock
    private AccusationRepository accusationRepository;
    @Mock
    private InvestigationRepository investigationRepository;
    @Mock
    private MysteryCaseRepository caseRepository;
    @Mock
    private SuspectRepository suspectRepository;
    @Mock
    private EvidenceRepository evidenceRepository;
    @Mock
    private PuzzleRepository puzzleRepository;
    @Mock
    private UserRepository userRepository;
    @Mock
    private ScoringService scoringService;

    @InjectMocks
    private AccusationService accusationService;

    private User user;
    private MysteryCase mysteryCase;
    private Investigation investigation;

    @BeforeEach
    void setUp() {
        user = new User("player1", "player1@test.org", "passhash", "PLAYER");
        user.setId(1L);

        mysteryCase = new MysteryCase("CASE #001", "Lab Incident", "Description", Difficulty.EASY, 10L, "Money / selling to a rival");
        mysteryCase.setId(100L);

        investigation = new Investigation(user, mysteryCase);
        investigation.setId(200L);
    }

    @Test
    @DisplayName("Submitting accusation on an already completed investigation must throw InvalidActionException")
    void testAccuseOnCompletedInvestigationThrows() {
        investigation.setStatus(InvestigationStatus.COMPLETED);

        when(investigationRepository.findById(200L)).thenReturn(Optional.of(investigation));

        AccusationRequest req = new AccusationRequest(10L, "Money / selling to a rival", Collections.emptyList());

        InvalidActionException ex = assertThrows(InvalidActionException.class, () ->
            accusationService.submitAccusation(200L, req, "player1")
        );

        assertTrue(ex.getMessage().contains("already completed"));
    }

    @Test
    @DisplayName("Submitting accusation when an accusation record already exists must throw InvalidActionException")
    void testAccuseTwiceThrows() {
        when(investigationRepository.findById(200L)).thenReturn(Optional.of(investigation));
        when(accusationRepository.findByInvestigationId(200L)).thenReturn(Optional.of(new Accusation()));

        AccusationRequest req = new AccusationRequest(10L, "Money / selling to a rival", Collections.emptyList());

        InvalidActionException ex = assertThrows(InvalidActionException.class, () ->
            accusationService.submitAccusation(200L, req, "player1")
        );

        assertTrue(ex.getMessage().contains("already been submitted"));
    }
}
