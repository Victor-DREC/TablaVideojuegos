import { useState, useEffect } from 'react'
import './App.css'
import TablaVideojuegos from './components/TablaVideojuegos.jsx';
import data from './data/videojuegos.js'
import FormularioVideojuegos from './components/FormularioVideojuegos.jsx';
import AlertaNotificacion from './components/AlertaNotificacion.jsx';

import { BrowserRouter, Route, Routes, Outlet } from 'react-router-dom';

import Navbar from './components/Navbar';
import PaginaError404 from './components/PaginaError404.jsx';

function LayoutConNavbar() {
  return (
    <>
      <Navbar />
      <Outlet /> 
    </>
  );
}

function App() {
  const [videojuegos, setVideojuegos] = useState(() => {
    const datosGuardados = localStorage.getItem("lista_videojuegos");
    return datosGuardados ? JSON.parse(datosGuardados) : data;
  });

  const [toast, setToast] = useState({ visible: false, mensaje: "" });

  useEffect(() => {
    localStorage.setItem("lista_videojuegos", JSON.stringify(videojuegos));
  }, [videojuegos]);

  function agregarJuego(nuevoJuego){
    setVideojuegos([...videojuegos, nuevoJuego]);
    setToast({ visible: true, mensaje: "¡Misión añadida al slot correctamente!" });
  }

  function eliminarJuego(id){
    const filtrados = videojuegos.filter((vjs) => vjs.id !== id);
    setVideojuegos(filtrados); 
    setToast({ visible: true, mensaje: "¡Videojuego eliminado del registro!" });
  }

  function editarJuego(juegoEditado){
    const actualizados = videojuegos.map((vjs) =>{
      if(vjs.id === juegoEditado.id){
        return juegoEditado;
      }else{
        return vjs;
      }
    });
    setVideojuegos(actualizados);
    setToast({ visible: true, mensaje: "¡Datos actualizados con éxito!" });
  }

  function manejarGuardar(juego){
    const existe = videojuegos.find((vjs)=> vjs.id === juego.id)
    if(existe){
      editarJuego(juego);
    }else{
      agregarJuego(juego);
    }
  }

  return (
    <BrowserRouter>
      {toast.visible && (
        <AlertaNotificacion 
          mensaje={toast.mensaje} 
          onClose={() => setToast({ visible: false, mensaje: "" })} 
        />
      )}

      <Routes>
        <Route element={<LayoutConNavbar />}>
          <Route
            path='/'
            element={
              <TablaVideojuegos
                videojuegos={videojuegos}
                onEliminar={eliminarJuego}
              />
            }
          />

          <Route
            path='/nuevo'
            element={
              <FormularioVideojuegos
                Onguardar={manejarGuardar}
              />
            }
          />

          <Route
            path='/editar'
            element={
              <FormularioVideojuegos
                Onguardar={manejarGuardar}
              />
            }
          />
        </Route>

        <Route
          path='*'
          element={
            <PaginaError404 />
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App;