import { useState } from 'react'
import './App.css'
import TablaVideojuegos from './components/TablaVideojuegos.jsx';
import data from './data/videojuegos.js'

function App() {

  const [videojuegos] = useState(data);

  return (
    <div>
      <TablaVideojuegos videojuegos={videojuegos}/>
    </div>
  )
}

export default App
