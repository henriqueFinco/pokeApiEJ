import { Link } from 'react-router-dom';
import './SideMenu.css';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

function SideMenu({ isOpen, onClose }: SideMenuProps) {
  return (
    <>
      {/* Fundo escuro clicável para fechar */}
      <div
        className={`overlay ${isOpen ? 'overlay--visible' : ''}`}
        onClick={onClose}
      />

      {/* Painel lateral */}
      <div className={`sidemenu ${isOpen ? 'sidemenu--open' : ''}`}>
        <button className="sidemenu__close" onClick={onClose}>✕</button>
        <nav className="sidemenu__nav">
          <Link to="/" onClick={onClose}>Home</Link>
          <Link to="/pokedex" onClick={onClose}>Pokédex</Link>
          <Link to="/search" onClick={onClose}>Busca</Link>
        </nav>
      </div>
    </>
  );
}

export default SideMenu;