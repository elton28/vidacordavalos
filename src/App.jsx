import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css'
import logo from './assets/logo Vidacor.png'

// Importación de las páginas
import Inicio from './pages/Inicio';
import Nosotros from './pages/Nosotros';
import Servicios from './pages/Servicios';
import Investigacion from './pages/Investigacion';
import Contacto from './pages/Contacto';
import NotFound from './pages/NotFound';

// Componente para volver arriba al cambiar de página
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <header>
          <nav>
            <Link to="/" className="logo-container" onClick={closeMenu}>
              <img src={logo} alt="VidaCor Logo" className="logo-img" />
              <span className="logo-text">Dr. Vicente Dávalos Cordero</span>
            </Link>

            <button className="menu-toggle" onClick={toggleMenu} aria-label="Abrir menú">
              <span className={`hamburger ${menuOpen ? 'active' : ''}`}></span>
            </button>

            <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
              <li><Link to="/" onClick={closeMenu}>Inicio</Link></li>
              <li><Link to="/nosotros" onClick={closeMenu}>Nosotros</Link></li>
              <li><Link to="/servicios" onClick={closeMenu}>Servicios</Link></li>
              <li><Link to="/investigacion" onClick={closeMenu}>Investigación</Link></li>
              <li><Link to="/contacto" onClick={closeMenu}>Contáctanos</Link></li>
              <li className="nav-social">
                <a 
                  href="https://www.facebook.com/VidaCorDrVicenteDavalos/#" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  title="Síguenos en Facebook"
                  className="social-icon-link"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 3.656 10.995 8.788 12.608v-9.313H5.895v-3.295h2.893V7.575c0-2.856 1.748-4.414 4.286-4.414 1.216 0 2.483.217 2.483.217v2.73h-1.399c-1.414 0-1.85.878-1.85 1.779v2.133h3.078l-.492 3.295h-2.586v9.313c5.132-1.613 8.788-6.618 8.788-12.608z"/>
                  </svg>
                </a>
              </li>
            </ul>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/investigacion" element={<Investigacion />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <footer style={{backgroundColor: '#0047AB', color: 'white', padding: '40px 20px', textAlign: 'center', marginTop: 'auto'}}>
          <p>© 2026 VidaCor - Dr. Vicente Dávalos Cordero</p>
          <p>Cochapata E13-57, Quito 170513 | 0987995596 / (02) 2261545</p>
        </footer>
      </div>
    </Router>
  )
}

export default App
