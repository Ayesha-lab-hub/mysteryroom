package com.mysteryroom.repository;

import com.mysteryroom.entity.MysteryCase;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface MysteryCaseRepository extends JpaRepository<MysteryCase, Long> {
    Optional<MysteryCase> findByCaseNumber(String caseNumber);
}
