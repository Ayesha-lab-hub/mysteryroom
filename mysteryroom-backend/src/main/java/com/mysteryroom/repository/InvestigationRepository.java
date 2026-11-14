package com.mysteryroom.repository;

import com.mysteryroom.entity.Investigation;
import com.mysteryroom.entity.InvestigationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface InvestigationRepository extends JpaRepository<Investigation, Long> {

    List<Investigation> findByUserIdOrderByStartedAtDesc(Long userId);

    List<Investigation> findByUserIdAndMysteryCaseId(Long userId, Long caseId);

    Optional<Investigation> findByUserIdAndMysteryCaseIdAndStatus(Long userId, Long caseId, InvestigationStatus status);

    @Query("SELECT i FROM Investigation i LEFT JOIN FETCH i.discoveredEvidence LEFT JOIN FETCH i.solvedPuzzles WHERE i.id = :id")
    Optional<Investigation> findByIdWithDetails(@Param("id") Long id);
}
