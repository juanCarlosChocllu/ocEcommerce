import { Routes, Route } from 'react-router-dom';
import InicioPagina from './Inicio/index.inicio';

function App() {
  return (
    <Routes>
      <Route path="/" element={<InicioPagina/>} />
    </Routes>
  );
}

export default App;
