package com.example.armandinho.model.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "images")
public class Images {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;

    @Column(name = "element_name")
    private String elementName;

    @Column(name = "image_src")
    private String image;

    public Images() {
    }

    /**
     * Construtor com todos os argumentos.
     */
    public Images(Long id, String elementName, String image) {
        this.id = id;
        this.elementName = elementName;
        this.image = image;
    }

    // --- GETTERS E SETTERS ---

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getElementName() {
        return elementName;
    }

    public void setElementName(String elementName) {
        this.elementName = elementName;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }
}

