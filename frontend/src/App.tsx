import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import Pokedex from './pages/Pokedex/Pokedex';
import Search from './pages/Search/Search';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pokedex" element={<Pokedex />} />
        <Route path="/search" element={<Search />} />
        <Route path="/search/:nameOrId" element={<Search />} /> {/* ← novo */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;