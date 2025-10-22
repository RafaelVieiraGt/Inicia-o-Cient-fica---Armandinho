package com.example.armandinho.infra.repository;

import com.example.armandinho.model.entity.GrammarQuestion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface GrammarQuestionRepository extends JpaRepository<GrammarQuestion, Long> {
}
