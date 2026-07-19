import { useEffect } from "react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import './FormularioVideojuegos.css';

function FormularioVideojuegos({ Onguardar }) {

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
    const [sinopsis, setSinopsis] = useState("");
    const [calificacion, setCalificacion] = useState("");

    const [errores, setErrores] = useState({});

    useEffect(() => {
        if (juegoRecuperado) {
            setTitulo(juegoRecuperado.titulo);
            setGenero(juegoRecuperado.genero);
            setPlataforma(juegoRecuperado.plataforma);
            setLanzamiento(juegoRecuperado.lanzamiento);
            setDisponible(juegoRecuperado.disponible);
            setPrecio(juegoRecuperado.precio);
            setProgreso(juegoRecuperado.progreso);
            setSinopsis(juegoRecuperado.sinopsis || "");
            setCalificacion(juegoRecuperado.calificacion || "");
        } else {
            setTitulo("");
            setGenero("");
            setPlataforma("");
            setLanzamiento("");
            setDisponible(true);
            setPrecio("");
            setProgreso("");
            setSinopsis("");
            setCalificacion("");
        }

        setErrores({});
    }, [juegoRecuperado]);

    const validarFormulario = () => {
        let erroresActivos = {};
        const fechaActual = new Date().toISOString().split("T")[0];

        if (!titulo || titulo.trim() === '') {
            erroresActivos.titulo = "El título no puede contener solo espacios en blanco.";
        }

        if (!lanzamiento) {
            erroresActivos.lanzamiento = "La fecha de lanzamiento es obligatoria.";
        } else if (lanzamiento > fechaActual) {
            erroresActivos.lanzamiento = "La fecha de lanzamiento no puede ser una fecha futura.";
        }

        if (!sinopsis) {
            erroresActivos.sinopsis = "La sinopsis de la misión es obligatoria.";
        } else if (sinopsis.length < 10 || sinopsis.length > 250) {
            erroresActivos.sinopsis = `La sinopsis debe tener entre 10 y 250 caracteres. (Actual: ${sinopsis.length})`;
        }

        const califNum = Number(calificacion);
        if (!calificacion) {
            erroresActivos.calificacion = "La calificación de la crítica es obligatoria.";
        } else if (isNaN(califNum) || califNum < 1 || califNum > 100) {
            erroresActivos.calificacion = "La calificación debe situarse estrictamente entre 1 y 100.";
        }

        return erroresActivos;
    };

    function manejarGuardar() {
        const erroresActivos = validarFormulario();

        if (Object.keys(erroresActivos).length > 0) {
            setErrores(erroresActivos);
            return;
        }

        setErrores({});

        const juego = {
            id: juegoRecuperado !== null && juegoRecuperado !== undefined ? juegoRecuperado.id : Date.now(),
            titulo: titulo,
            genero: genero,
            plataforma: plataforma,
            lanzamiento: lanzamiento,
            disponible: disponible,
            precio: Number(precio),
            progreso: Number(progreso),
            sinopsis: sinopsis,
            calificacion: Number(calificacion)
        };

        Onguardar(juego);
        navigate("/");
    }

    function manejarCancelar() {
        navigate("/");
    }

    const fechaMaxActual = new Date().toISOString().split("T")[0];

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
                        className={`gamer-input ${errores.titulo ? 'input-error' : ''}`}
                        value={titulo}
                        onChange={(e) => setTitulo(e.target.value)}
                        placeholder="Ej. Mario Bros"
                    />
                    {errores.titulo && (
                      <span className="error-message">
                        ⚠ {errores.titulo}
                      </span>
                    )}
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

                {/* PLATAFORMA */}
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

                {/* FECHA DE LANZAMIENTO */}
                <div className="form-gamer-group">
                    <label>Fecha de Lanzamiento:</label>
                    <input
                        type="date"
                        className={`gamer-input ${errores.lanzamiento ? 'input-error' : ''}`}
                        max={fechaMaxActual}
                        value={lanzamiento}
                        onChange={(e) => setLanzamiento(e.target.value)}
                    />
                    {errores.lanzamiento && (
                      <span className="error-message">
                        ⚠ {errores.lanzamiento}
                      </span>
                    )}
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

                {/* CALIFICACIÓN DE LA CRÍTICA */}
                <div className="form-gamer-group">
                    <label>Calificación de la Crítica (1-100):</label>
                    <input
                        type="number"
                        className={`gamer-input ${errores.calificacion ? 'input-error' : ''}`}
                        value={calificacion}
                        onChange={(e) => setCalificacion(e.target.value)}
                        placeholder="Ej. 95"
                    />
                    {errores.calificacion && (
                      <span className="error-message">
                        ⚠ {errores.calificacion}
                      </span>
                    )}
                </div>

                {/* SINOPSIS */}
                <div className="form-gamer-group full-width">
                    <label>Sinopsis / Descripción:</label>
                    <textarea
                        className={`gamer-textarea ${errores.sinopsis ? 'input-error' : ''}`}
                        value={sinopsis}
                        onChange={(e) => setSinopsis(e.target.value)}
                        placeholder="Escribe una breve reseña de la misión o historia del videojuego..."
                        rows="4"
                    />
                    {errores.sinopsis && (
                      <span className="error-message">
                        ⚠ {errores.sinopsis}
                      </span>
                    )}
                </div>

                {/* DISPONIBILIDAD */}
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

            {/* ACCIONES */}
            <div className="form-gamer-actions">
                <button className="btn-gamer btn-save" onClick={manejarGuardar}>
                    <span>Guardar Misión</span>
                </button>
                <button className="btn-gamer btn-cancel" onClick={manejarCancelar}>
                    <span>Cancelar</span>
                </button>
            </div>
        </div>
    );
}

export default FormularioVideojuegos;