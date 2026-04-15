import './Header.css';

interface HeaderProps {
  onMenuOpen: () => void;
}

function Header({ onMenuOpen }: HeaderProps) {
  return (
    <header className="header">
      <button className="btn-outline" onClick={onMenuOpen}>☰ Menu</button>
      <nav className="header__nav">
        <a href="https://panini.com.br/planet-manga/pokemon" target="_blank" rel="noreferrer">Mangás</a>
        <a href="https://www.nintendo.com/store" target="_blank" rel="noreferrer">Nintendo Store</a>
      </nav>
    </header>
  );
}

export default Header;