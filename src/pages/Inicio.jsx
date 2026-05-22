import { Link } from 'react-router-dom';
import fachadaImg from '../assets/fachada.jpg';

const Inicio = () => (
  <main>
    {/* Hero Section Panorámica corregida */}
    <section 
      className="hero" 
      style={{ 
        backgroundImage: `url(${fachadaImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'scroll',
        minHeight: '500px',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <h1 style={{ textShadow: '2px 2px 15px rgba(0, 0, 0, 0.8)' }}>Cuida tu Corazón</h1>
      <p style={{ textShadow: '1px 1px 10px rgba(0, 0, 0, 0.8)', fontWeight: '600' }}>
        Centro Cardiológico de Calidad desde 2016. Bienvenidos al lugar que cuida lo más importante para ti.
      </p>
      <div className="hero-btns">
        <Link to="/servicios" className="btn-primary">Explora Servicios</Link>
        <Link to="/contacto" className="btn-primary" data-discover="true" style={{ display: 'inline-block', backgroundColor: 'white', color: 'rgb(0, 71, 171)' }}>Contáctenos Hoy</Link>
      </div>
    </section>
    
    {/* Welcome Section */}
    <section className="welcome-section">
      <div className="welcome-content">
        <h2>Bienvenidos a VidaCor</h2>
        <p>
          Ofrecemos atención cardiológica de primer nivel con un enfoque en la prevención 
          y el diagnóstico preciso. Nuestro compromiso es brindar resultados confiables 
          mediante tecnología de vanguardia y un trato humano excepcional.
        </p>
      </div>
    </section>

    {/* Features Section */}
    <section className="features">
      <div className="features-grid">
        <div className="feature-item">
          <span className="feature-icon">🔬</span>
          <h3>Tecnología Avanzada</h3>
          <p>Equipos de última generación para diagnósticos no invasivos con la mayor precisión.</p>
        </div>
        
        <div className="feature-item">
          <span className="feature-icon">👨‍⚕️</span>
          <h3>Atención Especializada</h3>
          <p>Liderado por el Dr. Vicente Dávalos Cordero, experto en salud cardiovascular.</p>
        </div>
        
        <div className="feature-item">
          <span className="feature-icon">🛡️</span>
          <h3>Prevención</h3>
          <p>Enfoque integral en la detección temprana y control de factores de riesgo.</p>
        </div>
      </div>
    </section>

    {/* Call to Action Final */}
    <section style={{padding: '40px 20px', textAlign: 'center', backgroundColor: '#0047AB', color: 'white'}}>
      <h2 style={{marginBottom: '15px', fontSize: '1.8rem', color: 'white'}}>Su salud cardiovascular es nuestra prioridad</h2>
      <p style={{marginBottom: '20px', fontSize: '1.1rem', opacity: '0.9', color: 'white'}}>Estamos ubicados en Cochapata E13-57, Quito. ¡Visítenos!</p>
      <Link to="/contacto" className="btn-primary" data-discover="true" style={{display: 'inline-block', backgroundColor: 'white', color: 'rgb(0, 71, 171)'}}>Contáctenos Hoy</Link>
    </section>
  </main>
);

export default Inicio;
