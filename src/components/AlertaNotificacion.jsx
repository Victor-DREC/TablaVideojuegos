import { useEffect } from 'react';
import './AlertaNotificacion.css';

function AlertaNotificacion({ mensaje, onClose }) {
  useEffect(() => {
    // Temporizador interno para que la alerta se desvanezca tras 3 segundos
    const temporizador = setTimeout(() => {
      onClose();
    }, 3000);
    
    // Limpieza del temporizador si el componente se desmonta antes
    return () => clearTimeout(temporizador);
  }, [onClose]);

  return (
    <div className="gamer-toast">
      <div className="gamer-toast-content">
        <span className="gamer-toast-icon">✓</span>
        <p className="gamer-toast-text">{mensaje}</p>
      </div>
    </div>
  );
}

export default AlertaNotificacion;