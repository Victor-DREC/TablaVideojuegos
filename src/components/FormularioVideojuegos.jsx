import { useEffect } from "react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import './FormularioVideojuegos.css';

function FormularioVideojuegos({Onguardar}){


    const location = useLocation();
    const navigate = useNavigate();

    const juegoRecuperado = location.state?.videojuego || null;


    const [titulo, setTitulo] = useState("");
    const [genero, setGenero] = useState("");
    const [plataforma, setPlataforma] = useState("");
    const [lanzamiento, setLanzamiento] = useState("");
    const [precio, setPrecio] = useState("");
    const [progreso, setProgreso] = useState("");
    const [disponible, setDisponible] = useState(true);

    useEffect(() => {
        if(juegoRecuperado){
            setTitulo(juegoRecuperado.titulo);
            setGenero(juegoRecuperado.genero);
            setPlataforma(juegoRecuperado.plataforma);
            setLanzamiento(juegoRecuperado.lanzamiento);
            setDisponible(juegoRecuperado.disponible);
            setPrecio(juegoRecuperado.precio);
            setProgreso(juegoRecuperado.progreso);
        }else{
            setTitulo("");
            setGenero("");
            setPlataforma("");
            setLanzamiento("");
            setDisponible("");
            setPrecio("");
            setProgreso("");
        }
    }, [juegoRecuperado] );

    function manejarGuardar(){
        const juego ={
            id: juegoRecuperado !== null && juegoRecuperado !== undefined ? juegoRecuperado.id : Date.now(),
            titulo: titulo,
            genero: genero,
            plataforma: plataforma,
            lanzamiento: lanzamiento,
            disponible: disponible,
            precio: Number(precio),
            progreso: Number(progreso)
        };

        Onguardar(juego)
        navigate("/")
    }

    function manejarCancelar(){
        navigate("/")
    }

    return (
        <div className="form-gamer-container">
      <div className="form-gamer-header">
        <h2>Información del Videojuego</h2>
        <span className="form-subtitle">Configuración de Slot</span>
      </div>
      
      <div className="form-gamer-grid">
        {/* TÍTULO */}
        <div className="form-gamer-group">
          <label>Título del Videojuego:</label>
          <input
            type="text"
            className="gamer-input"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Ej. Mario Bros"
          />
        </div>

        {/* GÉNERO */}
        <div className="form-gamer-group">
          <label>Género:</label>
          <select 
            className="gamer-select"
            value={genero}
            onChange={(e) => setGenero(e.target.value)}
          >
            <option value="" disabled>-- Selecciona una opción --</option>
            <option value="Acción">Acción</option>
            <option value="Aventura y Acción-Aventura">Aventura y Acción-Aventura</option>
            <option value="Rol (RPG)">Rol (RPG)</option>
            <option value="Estrategia">Estrategia</option>
            <option value="Simulación y Deportes">Simulación y Deportes</option>
            <option value="Puzles y Habilidad">Puzles y Habilidad</option>
            <option value="Formatos y Modos de Juego">Formatos y Modos de Juego</option>
          </select>
        </div>

        {/* PLATAFORMA (Ocupa ancho completo en el grid interno de PC si es necesario) */}
        <div className="form-gamer-group full-width">
          <p className="radio-group-title">Plataforma:</p>
          <div className="gamer-radio-grid">
            {["Dispositivos Móviles", "Play Station", "Nintendo", "XBox", "PC"].map((plat) => (
              <label key={plat} className={`gamer-radio-label ${plataforma === plat ? 'active-radio' : ''}`}>
                <input 
                  type="radio" 
                  name="plataforma"
                  value={plat} 
                  checked={plataforma === plat} 
                  onChange={(e) => setPlataforma(e.target.value)} 
                />
                <span className="radio-custom-box"></span>
                <span className="radio-text">{plat}</span>
              </label>
            ))}
          </div>
        </div>

        {/* AÑO DE LANZAMIENTO */}
        <div className="form-gamer-group">
          <label>Año de Lanzamiento:</label>
          <input
            type="text"
            className="gamer-input"
            value={lanzamiento}
            onChange={(e) => setLanzamiento(e.target.value)}
            placeholder="Ej. 2026"
          />
        </div>

        {/* PRECIO */}
        <div className="form-gamer-group">
          <label>Precio:</label>
          <input
            type="text"
            className="gamer-input"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            placeholder="Ej. 50"
          />
        </div>

        {/* PROGRESO */}
        <div className="form-gamer-group">
          <label>Progreso (%):</label>
          <input
            type="text"
            className="gamer-input"
            value={progreso}
            onChange={(e) => setProgreso(e.target.value)}
            placeholder="Ej. 85"
          />
        </div>

        {/* DISPONIBILIDAD (CHECKBOX) */}
        <div className="form-gamer-group flex-align">
          <label className={`gamer-checkbox-label ${disponible ? 'active-check' : ''}`}>
            <input 
              type="checkbox" 
              checked={disponible} 
              onChange={(e) => setDisponible(e.target.checked)} 
            />
            <span className="checkbox-custom-box"></span>
            <span className="checkbox-text">Estado: {disponible ? 'ONLINE' : 'OFFLINE'}</span>
          </label>
        </div>
      </div>

      {/* ACCIONES / BOTONES */}
      <div className="form-gamer-actions">
        <button className="btn-gamer btn-save" onClick={manejarGuardar}>
          <span>Guardar Misión</span>
        </button>
        <button className="btn-gamer btn-cancel" onClick={manejarCancelar}>
          <span>Cancelar</span>
        </button>
      </div>
    </div>
    )
}

export default FormularioVideojuegos;