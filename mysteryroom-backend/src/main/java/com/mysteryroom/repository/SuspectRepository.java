package com.mysteryroom.repository;

import com.mysteryroom.entity.Suspect;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SuspectRepository extends JpaRepository<Suspect, Long> {
    List<Suspect> findByMysteryCaseId(Long caseId);
}
