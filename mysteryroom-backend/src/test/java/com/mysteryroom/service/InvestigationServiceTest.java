package com.mysteryroom.service;

import com.mysteryroom.dto.InvestigateLocationResponse;
import com.mysteryroom.dto.SolvePuzzleResponse;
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

import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("InvestigationService Unit Tests")
class InvestigationServiceTest {

    @Mock
    private InvestigationRepository investigationRepository;
    @Mock
    private MysteryCaseRepository caseRepository;
    @Mock
    private LocationRepository locationRepository;
    @Mock
    private EvidenceRepository evidenceRepository;
    @Mock
    private PuzzleRepository puzzleRepository;
    @Mock
    private SuspectRepository suspectRepository;
    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private InvestigationService investigationService;

    private User testUser;
    private MysteryCase testCase;
    private Investigation testInvestigation;
    private Location testLocation;
    private Puzzle testPuzzle;
    private Evidence unlockedEvidence;
    private Evidence lockedEvidence;

    @BeforeEach
    void setUp() {
        testUser = new User("detective1", "det@test.com", "hash", "PLAYER");
        testUser.setId(1L);

        testCase = new MysteryCase("CASE #001", "The Missing Prototype", "Story", Difficulty.EASY, 10L, "Money");
        testCase.setId(100L);

        testInvestigation = new Investigation(testUser, testCase);
        testInvestigation.setId(200L);

        testLocation = new Location(testCase, "Computer Lab 3", "Lab room");
        testLocation.setId(300L);

        testPuzzle = new Puzzle(testCase, "Drawer PIN", PuzzleType.CODE, "PIN?", "Hint", "2409");
        testPuzzle.setId(400L);

        unlockedEvidence = new Evidence(testCase, testLocation, "Access Log", EvidenceType.ACCESS_LOG, "Log data", true, null);
        unlockedEvidence.setId(501L);

        lockedEvidence = new Evidence(testCase, testLocation, "Hidden Note", EvidenceType.NOTE, "Secret meeting", true, testPuzzle);
        lockedEvidence.setId(502L);
    }

    @Test
    @DisplayName("Visiting a location should discover unlocked evidence but keep puzzle-locked evidence hidden")
    void testLocationInvestigationHidesLockedEvidence() {
        when(investigationRepository.findById(200L)).thenReturn(Optional.of(testInvestigation));
        when(locationRepository.findById(300L)).thenReturn(Optional.of(testLocation));
        when(evidenceRepository.findByLocationId(300L)).thenReturn(List.of(unlockedEvidence, lockedEvidence));

        InvestigateLocationResponse response = investigationService.investigateLocation(200L, 300L, "detective1");

        assertNotNull(response);
        assertEquals(1, response.getNewlyDiscoveredEvidence().size(), "Only unlocked evidence should be discovered");
        assertEquals("Access Log", response.getNewlyDiscoveredEvidence().get(0).getTitle());
        assertTrue(testInvestigation.getDiscoveredEvidence().contains(unlockedEvidence));
        assertFalse(testInvestigation.getDiscoveredEvidence().contains(lockedEvidence), "Locked evidence must remain hidden");
    }

    @Test
    @DisplayName("Submitting wrong answer to a puzzle should return correct=false and not unlock evidence")
    void testSolvePuzzleWrongAnswer() {
        when(investigationRepository.findById(200L)).thenReturn(Optional.of(testInvestigation));
        when(puzzleRepository.findById(400L)).thenReturn(Optional.of(testPuzzle));

        SolvePuzzleResponse response = investigationService.solvePuzzle(200L, 400L, "wrong_pin", "detective1");

        assertNotNull(response);
        assertFalse(response.isCorrect());
        assertTrue(response.getUnlockedEvidence().isEmpty());
        assertFalse(testInvestigation.getSolvedPuzzles().contains(testPuzzle));
    }

    @Test
    @DisplayName("Submitting correct answer should solve puzzle and unlock linked evidence")
    void testSolvePuzzleSuccess() {
        when(investigationRepository.findById(200L)).thenReturn(Optional.of(testInvestigation));
        when(puzzleRepository.findById(400L)).thenReturn(Optional.of(testPuzzle));
        when(evidenceRepository.findByLockedByPuzzleId(400L)).thenReturn(List.of(lockedEvidence));

        SolvePuzzleResponse response = investigationService.solvePuzzle(200L, 400L, " 2409 ", "detective1");

        assertNotNull(response);
        assertTrue(response.isCorrect());
        assertEquals(1, response.getUnlockedEvidence().size());
        assertEquals("Hidden Note", response.getUnlockedEvidence().get(0).getTitle());
        assertTrue(testInvestigation.getSolvedPuzzles().contains(testPuzzle));
        assertTrue(testInvestigation.getDiscoveredEvidence().contains(lockedEvidence));
    }

    @Test
    @DisplayName("Attempting to solve an already solved puzzle must throw InvalidActionException")
    void testSolvePuzzleAlreadySolved() {
        testInvestigation.getSolvedPuzzles().add(testPuzzle);

        when(investigationRepository.findById(200L)).thenReturn(Optional.of(testInvestigation));
        when(puzzleRepository.findById(400L)).thenReturn(Optional.of(testPuzzle));

        InvalidActionException ex = assertThrows(InvalidActionException.class, () ->
            investigationService.solvePuzzle(200L, 400L, "2409", "detective1")
        );

        assertTrue(ex.getMessage().contains("already been solved"));
    }

    @Test
    @DisplayName("Attempting to investigate a location on a completed investigation must throw InvalidActionException")
    void testInvestigateOnCompletedCaseThrowsException() {
        testInvestigation.setStatus(InvestigationStatus.COMPLETED);

        when(investigationRepository.findById(200L)).thenReturn(Optional.of(testInvestigation));

        InvalidActionException ex = assertThrows(InvalidActionException.class, () ->
            investigationService.investigateLocation(200L, 300L, "detective1")
        );

        assertTrue(ex.getMessage().contains("already completed"));
    }
}
