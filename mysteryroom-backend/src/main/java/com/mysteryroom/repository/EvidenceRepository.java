package com.mysteryroom.repository;

import com.mysteryroom.entity.Evidence;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EvidenceRepository extends JpaRepository<Evidence, Long> {
    List<Evidence> findByMysteryCaseId(Long caseId);
    List<Evidence> findByLocationId(Long locationId);
    List<Evidence> findByLockedByPuzzleId(Long puzzleId);
}
