import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import GestionPeliculas from './pages/GestionPeliculas';

function App() {
  return (
    <Router>
      <Routes>
        {/* Enlace directo inicial al panel principal de películas */}
        <Route path="/" element={<GestionPeliculas />} />
        
        {/* Ruta estándar requerida por la estructura del taller (/gestion) */}
        <Route path="/gestion" element={<GestionPeliculas />} />

        {/* Redirección preventiva ante rutas inválidas */}
        <Route path="*" element={<Navigate to="/gestion" replace />} />
      </Routes>
    </Router>
  );
}

export default App;