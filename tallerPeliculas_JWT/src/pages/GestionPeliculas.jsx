import React, { useState, useEffect } from 'react';
import ListaPeliculas from '../components/ListaPeliculas';

const GestionPeliculas = () => {
  const [peliculas, setPeliculas] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [genero, setGenero] = useState('');
  const [foto, setFoto] = useState(null);
  
  // Modales y Edición
  const [editandoPelicula, setEditandoPelicula] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // URL adaptada al mapeo /auth obligatorio determinado por el taller
  const API_URL = 'http://localhost:8080/auth/peliculas';
  const token = localStorage.getItem('token'); 

  // LEER (GET)
  const cargarPeliculas = async () => {
    try {
      const resp = await fetch(API_URL, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (resp.ok) {
        const data = await resp.json();
        setPeliculas(data);
      }
    } catch (error) {
      console.error("Error al traer las películas:", error);
    }
  };

  useEffect(() => {
    cargarPeliculas();
  }, []);

  // CREAR (POST)
  const handleGuardar = async (e) => {
    e.preventDefault();
    if (!foto) {
      alert("Por favor, selecciona una imagen para la cartelera.");
      return;
    }

    const formData = new FormData();
    formData.append('titulo', titulo);
    formData.append('genero', genero);
    formData.append('foto', foto); 

    try {
      // El navegador gestiona automáticamente el Content-Type y boundary al enviar FormData
      const resp = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      if (resp.ok) {
        setTitulo('');
        setGenero('');
        setFoto(null);
        document.getElementById('file-input').value = '';
        cargarPeliculas();
      }
    } catch (error) {
      console.error("Error al registrar:", error);
    }
  };

  // ELIMINAR (DELETE)
  const handleEliminar = async (id) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar esta película?")) {
      try {
        const resp = await fetch(`${API_URL}/${id}`, {
          method: 'DELETE',
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (resp.ok) {
          cargarPeliculas(); 
        }
      } catch (error) {
        console.error("Error al eliminar:", error);
      }
    }
  };

  // CONFIGURAR FORMULARIO PARA EDITAR
  const abrirEditar = (pelicula) => {
    setEditandoPelicula(pelicula);
    setTitulo(pelicula.titulo);
    setGenero(pelicula.genero);
    setShowModal(true);
  };

  // ACTUALIZAR (PUT)
  const handleActualizar = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('titulo', titulo);
    formData.append('genero', genero);
    if (foto) formData.append('foto', foto); 

    try {
      const resp = await fetch(`${API_URL}/${editandoPelicula.id}`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      if (resp.ok) {
        setShowModal(false);
        setEditandoPelicula(null);
        setTitulo('');
        setGenero('');
        setFoto(null);
        cargarPeliculas();
      }
    } catch (error) {
      console.error("Error al actualizar:", error);
    }
  };

  return (
    <div className="gestion-container">
      {/* MARQUESINA: encabezado tipo cartel de cine con focos animados */}
      <header className="marquee">
        <div className="marquee-bulbs" aria-hidden="true">
          {Array.from({ length: 11 }).map((_, i) => <span key={i}></span>)}
        </div>
        <h1 className="marquee-title">🎬 Cartelera Cinema ISTMI</h1>
        <p className="marquee-subtitle">Ahora en funciones · Módulo CRUD</p>
      </header>

      {!showModal && (
        <div className="ticket-booth">
          <h3>Añadir Nueva Película</h3>
          <form onSubmit={handleGuardar} className="form-items">
            <label htmlFor="input-titulo">Título</label>
            <input id="input-titulo" type="text" placeholder="Ej: El Padrino" value={titulo} onChange={e => setTitulo(e.target.value)} required />

            <label htmlFor="input-genero">Género</label>
            <input id="input-genero" type="text" placeholder="Ej: Acción, Terror, Drama" value={genero} onChange={e => setGenero(e.target.value)} required />

            <label htmlFor="file-input">Póster</label>
            <input id="file-input" type="file" accept="image/*" onChange={e => setFoto(e.target.files[0])} required />

            <button type="submit" className="btn-submit">Subir Película</button>
          </form>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Modificar Registro</h3>
            <form onSubmit={handleActualizar}>
              <label htmlFor="edit-titulo">Título</label>
              <input id="edit-titulo" type="text" placeholder="Título" value={titulo} onChange={e => setTitulo(e.target.value)} required />

              <label htmlFor="edit-genero">Género</label>
              <input id="edit-genero" type="text" placeholder="Género" value={genero} onChange={e => setGenero(e.target.value)} required />

              <p className="help-text">Opcional: Selecciona un archivo solo si vas a cambiar la imagen actual.</p>
              <input type="file" accept="image/*" onChange={e => setFoto(e.target.files[0])} />
              <div className="modal-actions">
                <button type="submit" className="btn-update">Actualizar Cambios</button>
                <button type="button" className="btn-cancel" onClick={() => { setShowModal(false); setEditandoPelicula(null); setTitulo(''); setGenero(''); }}>Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="section-heading">
        <h3>Películas Disponibles</h3>
      </div>
      <ListaPeliculas peliculas={peliculas} onEliminar={handleEliminar} onEditar={abrirEditar} />
    </div>
  );
};

export default GestionPeliculas;