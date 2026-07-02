package com.krakedev.tallerPeliculas_JWT.repositories;

import com.krakedev.tallerPeliculas_JWT.entidades.Pelicula;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PeliculaRepository extends JpaRepository<Pelicula, Integer> {
}