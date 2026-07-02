import React, { useEffect, useState } from 'react';

const ListaPeliculas = ({ peliculas, onEliminar, onEditar }) => {
  const [objectUrls, setObjectUrls] = useState({});

  useEffect(() => {
    const urlsNuevas = {};

    peliculas.forEach((pelicula) => {
      if (pelicula.foto && pelicula.mimeType) {
        try {
          // Convertir el String binario de Spring Boot a un array binario en JavaScript
          const binaryString = window.atob(pelicula.foto);
          const bytes = new Uint8Array(binaryString.length);
          for (let i = 0; i < binaryString.length; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }

          // Crear el objeto Blob nativo con su respectivo tipo MIME
          const blob = new Blob([bytes], { type: pelicula.mimeType });

          // Generar la Object URL exigida en el Paso 3 del taller
          urlsNuevas[pelicula.id] = URL.createObjectURL(blob);
        } catch (error) {
          console.error("Error al generar Object URL para: " + pelicula.titulo, error);
        }
      }
    });

    setObjectUrls(urlsNuevas);

    // Paso 3 y Adicional: Liberar las Object URLs previas para evitar fugas de memoria
    return () => {
      Object.values(urlsNuevas).forEach((url) => URL.revokeObjectURL(url));
    };
  }, [peliculas]);

  const obtenerSrcImagen = (id) => {
    return objectUrls[id] || 'https://via.placeholder.com/300x400?text=Sin+Poster';
  };

  return (
    <div className="cards-grid">
      {peliculas.map((pelicula) => (
        <div key={pelicula.id} className="card-movie">
          <div className="card-image-container">
            <img 
              src={obtenerSrcImagen(pelicula.id)} 
              alt={pelicula.titulo} 
              className="card-img"
            />
          </div>

          {/* Línea perforada: la frontera visual entre "póster" y "talón" de boleto */}
          <div className="ticket-perforation" aria-hidden="true"></div>

          <div className="card-body">
            <h3 className="card-title">{pelicula.titulo}</h3>
            <span className="card-genre">🍿 {pelicula.genero}</span>
            <div className="card-actions">
              <button 
                className="btn-edit" 
                onClick={() => onEditar(pelicula)}
              >
                Editar
              </button>
              <button 
                className="btn-delete" 
                onClick={() => onEliminar(pelicula.id)}
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ListaPeliculas;