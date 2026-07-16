import React from 'react';
import './TablaVideojuegos.css'; // Importamos el CSS gamer responsive


function TablaVideojuegos({ videojuegos = [] }) {
  return (
    <div className="gamer-container">
      <div className="gamer-header">
        <div className="title-wrapper">
          <span className="live-indicator"></span>
          <h2>Lobby de Videojuegos</h2>
        </div>
        <span className="badge-gamer-count">{videojuegos.length} Detectados</span>
      </div>
      
      <div className="gamer-responsive-wrapper">
        <table className="gamer-table">
          <thead>
            <tr>
              <th>Título</th>
              <th>Género</th>
              <th>Plataforma</th>
              <th>Lanzamiento</th>
              <th>Precio</th>
              <th>Estado</th>
              <th>Progreso</th>
            </tr>
          </thead>
          <tbody>
            {videojuegos.map((vjs) => {
              const progresoValue = Math.min(Math.max(vjs.progreso ?? 0, 0), 100); // Forzar rango 0-100
              const esDisponible = vjs.disponible === 'Sí' || vjs.disponible === true || String(vjs.disponible).toLowerCase() === 'disponible';

              return (
                <tr key={vjs.id || vjs.titulo}>
                  <td data-label="Título" className="gamer-title">{vjs.titulo}</td>
                  <td data-label="Género">{vjs.genero}</td>
                  <td data-label="Plataforma">
                    <span className="badge-gamer-platform">{vjs.plataforma}</span>
                  </td>
                  <td data-label="Lanzamiento">{vjs.lanzamiento}</td>
                  <td data-label="Precio" className="gamer-price">${Number(vjs.precio).toFixed(2)}</td>
                  <td data-label="Estado">
                    <span className={`badge-gamer-status ${esDisponible ? 'status-online' : 'status-offline'}`}>
                      {esDisponible ? 'ONLINE' : 'OFFLINE'}
                    </span>
                  </td>
                  <td data-label="Progreso">
                    {/* Barra de progreso con porcentaje integrado en el interior */}
                    <div className="gamer-progress-container">
                      <div className="gamer-progress-wrapper">
                        <div 
                          className="gamer-progress-bar" 
                          style={{ width: `${progresoValue}%` }}
                        >
                          {/* El porcentaje aparece centrado dentro si hay suficiente espacio */}
                          {progresoValue >= 20 && (
                            <span className="inner-progress-text">{progresoValue}%</span>
                          )}
                        </div>
                        {/* Si el progreso es muy bajo, lo mostramos fuera para que no se amontone */}
                        {progresoValue < 20 && (
                          <span className="outer-progress-text">{progresoValue}%</span>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TablaVideojuegos;