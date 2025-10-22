package com.example.armandinho.infra.repository;

import com.example.armandinho.model.entity.NumberQuestion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface NumberQuestionRepository extends JpaRepository<NumberQuestion, Long> {
}
