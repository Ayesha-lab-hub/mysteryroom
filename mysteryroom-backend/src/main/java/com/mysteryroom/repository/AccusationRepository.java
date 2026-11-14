package com.mysteryroom.repository;

import com.mysteryroom.entity.Accusation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AccusationRepository extends JpaRepository<Accusation, Long> {

    Optional<Accusation> findByInvestigationId(Long investigationId);

    @Query("SELECT a FROM Accusation a LEFT JOIN FETCH a.supportingEvidence WHERE a.investigation.id = :investigationId")
    Optional<Accusation> findByInvestigationIdWithEvidence(@Param("investigationId") Long investigationId);
}
