package com.krakedev.tallerPeliculas_JWT.entidades;

import jakarta.persistence.*;

@Entity
@Table(name = "peliculas")
public class Pelicula {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(nullable = false)
    private String titulo;

    @Column(nullable = false)
    private String genero;

    @Column(name = "mime_type")
    private String mimeType;

   
    @Column(name = "foto", columnDefinition = "bytea")
    private byte[] foto;

    // Constructor vacío requerido por JPA
    public Pelicula() {}

    // Constructor con parámetros
    public Pelicula(Integer id, String titulo, String genero, String mimeType, byte[] foto) {
        this.id = id;
        this.titulo = titulo;
        this.genero = genero;
        this.mimeType = mimeType;
        this.foto = foto;
    }

    // Getters y Setters
    public Integer getId() { 
        return id; 
    }
    public void setId(Integer id) { 
        this.id = id; 
    }

    public String getTitulo() { 
        return titulo; 
    }
    public void setTitulo(String titulo) { 
        this.titulo = titulo; 
    }

    public String getGenero() { 
        return genero; 
    }
    public void setGenero(String genero) { 
        this.genero = genero; 
    }

    public String getMimeType() { 
        return mimeType; 
    }
    public void setMimeType(String mimeType) { 
        this.mimeType = mimeType; 
    }

    public byte[] getFoto() { 
        return foto; 
    }
    public void setFoto(byte[] foto) { 
        this.foto = foto; 
    }
}