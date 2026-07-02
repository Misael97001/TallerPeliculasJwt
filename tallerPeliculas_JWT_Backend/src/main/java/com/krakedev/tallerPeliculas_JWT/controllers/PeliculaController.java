package com.krakedev.tallerPeliculas_JWT.controllers;

import com.krakedev.tallerPeliculas_JWT.entidades.Pelicula;
import com.krakedev.tallerPeliculas_JWT.repositories.PeliculaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/auth/peliculas") 
@CrossOrigin(origins = "http://localhost:5174") 
public class PeliculaController {

    @Autowired
    private PeliculaRepository peliculaRepository;

    // GET: Listar todas las películas
    @GetMapping
    public ResponseEntity<List<Pelicula>> listarTodas() {
        return ResponseEntity.ok(peliculaRepository.findAll());
    }

    // POST: Registrar una nueva película con su respectivo poster binario
    @PostMapping(consumes = {MediaType.MULTIPART_FORM_DATA_VALUE})
    public ResponseEntity<?> crear(
            @RequestParam("titulo") String titulo,
            @RequestParam("genero") String genero,
            @RequestParam("foto") MultipartFile archivoFoto) {
        try {
            Pelicula pelicula = new Pelicula();
            pelicula.setTitulo(titulo);
            pelicula.setGenero(genero);
            
            if (archivoFoto != null && !archivoFoto.isEmpty()) {
                pelicula.setFoto(archivoFoto.getBytes());
                pelicula.setMimeType(archivoFoto.getContentType());
            } else {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("La imagen de la película es requerida.");
            }
            
            Pelicula guardada = peliculaRepository.save(pelicula);
            return ResponseEntity.status(HttpStatus.CREATED).body(guardada);
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error al procesar el archivo de imagen.");
        }
    }

    // DELETE: Eliminar película de la base de datos por ID (Retorna 200 OK para la captura del taller)
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Integer id) {
        Optional<Pelicula> opcional = peliculaRepository.findById(id);
        if (opcional.isPresent()) {
            peliculaRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Película no encontrada");
    }

    // PUT: Actualizar registros existentes (La foto es opcional, si viene vacía conserva la anterior)
    @PutMapping(value = "/{id}", consumes = {MediaType.MULTIPART_FORM_DATA_VALUE})
    public ResponseEntity<?> editar(
            @PathVariable Integer id,
            @RequestParam("titulo") String titulo,
            @RequestParam("genero") String genero,
            @RequestParam(value = "foto", required = false) MultipartFile archivoFoto) {
        
        Optional<Pelicula> opcional = peliculaRepository.findById(id);
        if (!opcional.isPresent()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Película no encontrada");
        }

        try {
            Pelicula peliculaExistente = opcional.get();
            peliculaExistente.setTitulo(titulo);
            peliculaExistente.setGenero(genero);

            if (archivoFoto != null && !archivoFoto.isEmpty()) {
                peliculaExistente.setFoto(archivoFoto.getBytes());
                peliculaExistente.setMimeType(archivoFoto.getContentType());
            }

            Pelicula actualizada = peliculaRepository.save(peliculaExistente);
            return ResponseEntity.ok(actualizada);
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error al actualizar la imagen binaria.");
        }
    }
}