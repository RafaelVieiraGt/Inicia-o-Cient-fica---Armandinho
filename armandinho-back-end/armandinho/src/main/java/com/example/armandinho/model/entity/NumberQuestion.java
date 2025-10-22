package com.example.armandinho.model.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "number_question")
public class NumberQuestion {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    @Column(name = "number")
    private String number;

    @Column(name = "correct_answer")
    private String correctAnswer;

    @Column(name = "wrong_answer")
    private String wrongAnswer;

    public NumberQuestion() {
    }

    public NumberQuestion(String number, String correctAnswer, String wrongAnswer, Images image) {
        this.number = number;
        this.correctAnswer = correctAnswer;
        this.wrongAnswer = wrongAnswer;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNumber() {
        return this.number;
    }

    public void setNumber(String number) {
        this.number = number;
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
}
