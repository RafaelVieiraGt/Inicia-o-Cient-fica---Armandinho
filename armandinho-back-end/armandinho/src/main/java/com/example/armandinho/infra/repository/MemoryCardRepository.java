package com.example.armandinho.infra.repository;

import com.example.armandinho.model.entity.Images;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MemoryCardRepository extends JpaRepository<Images, Long> {
}
