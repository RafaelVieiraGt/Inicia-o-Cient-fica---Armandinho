package com.example.armandinho.model.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "grammar_question")
public class GrammarQuestion {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    @Column(name = "correct_answer")
    private String correctAnswer;

    @Column(name = "wrong_answer")
    private String wrongAnswer;

    @OneToOne(cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "image_id", referencedColumnName = "id")
    private Images image;


    // Construtores, Getters e Setters continuam os mesmos

    public GrammarQuestion() {
    }

    public GrammarQuestion(String correctAnswer, String wrongAnswer, Images image) {
        this.correctAnswer = correctAnswer;
        this.wrongAnswer = wrongAnswer;
        this.image = image;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCorrectAnswer() {
        return correctAnswer;
    }

    public void setCorrectAnswer(String correctAnswer) {
        this.correctAnswer = correctAnswer;
    }

    public String getWrongAnswer() {
        return wrongAnswer;
    }

    public void setWrongAnswer(String wrongAnswer) {
        this.wrongAnswer = wrongAnswer;
    }

    public Images getImage() {
        return image;
    }

    public void setImage(Images image) {
        this.image = image;
    }
}