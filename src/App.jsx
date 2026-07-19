import { useState } from 'react'
import './App.css'
import TablaVideojuegos from './components/TablaVideojuegos.jsx';
import data from './data/videojuegos.js'
import FormularioVideojuegos from './components/FormularioVideojuegos.jsx';

// Importamos Outlet junto con las herramientas de enrutamiento
import { BrowserRouter, Route, Routes, Outlet } from 'react-router-dom';

import Navbar from './components/Navbar';
import PaginaError404 from './components/PaginaError404.jsx';

// 1. Creamos el contenedor Layout que renderiza la barra superior y sus páginas hijas
function LayoutConNavbar() {
  return (
    <>
      <Navbar />
      <Outlet /> {/* Aquí se inyectarán la tabla o el formulario según la ruta */}
    </>
  );
}

function App() {
  const [videojuegos, setVideojuegos] = useState(data);

  function agregarJuego(nuevoJuego){
    setVideojuegos([...videojuegos, nuevoJuego]);
  }

  function eliminarJuego(id){
    const filtrados = videojuegos.filter((vjs) => vjs.id !== id);
    setVideojuegos(filtrados); 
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
      <Routes>
        
        {/* 2. Envolvemos las rutas normales dentro del Layout con Navbar */}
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

        {/* 3. La ruta de error queda completamente fuera del Layout, por ende, SIN Navbar */}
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