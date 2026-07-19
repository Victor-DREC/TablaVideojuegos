import React from 'react';
import { Link } from 'react-router-dom';
import './error404.css'; // Importamos el CSS específico de la anomalía

function PaginaError404() {
  return (
    <div className="error-404-container">
      <div className="error-hud-box">
        {/* Código de error con efecto visual de fallo */}
        <h1 className="error-code" data-text="404">404</h1>
        
        <div className="error-status-badge">
          <span className="warning-pulse"></span>
          CRITICAL ERROR: URL_NOT_FOUND
        </div>

        <p className="error-message">
          La coordenada de red a la que intentas saltar ha sido borrada, 
          está encriptada o pertenece a un sector fuera de la simulación.
        </p>

        <div className="system-logs">
          <code>&gt; STATUS: DISCONNECTED</code>
          <code>&gt; ERROR_CODE: 0x0000404</code>
          <code>&gt; ACTION: REBOOT REQUIRED</code>
        </div>

        {/* Botón de retorno al Lobby */}
        <div className="error-actions">
          <Link to="/" className="btn-reboot">
            <span>Reiniciar Sistema (Lobby)</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PaginaError404;