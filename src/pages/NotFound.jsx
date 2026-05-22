import { Link } from 'react-router-dom';

const NotFound = () => (
  <main style={{ 
    padding: '100px 20px', 
    textAlign: 'center', 
    minHeight: '60vh', 
    display: 'flex', 
    flexDirection: 'column', 
    justifyContent: 'center', 
    alignItems: 'center' 
  }}>
    <h1 style={{ fontSize: '4rem', color: '#0047AB', marginBottom: '20px' }}>404</h1>
    <h2 style={{ fontSize: '1.8rem', marginBottom: '20px' }}>Página no encontrada</h2>
    <p style={{ color: '#64748b', marginBottom: '30px', maxWidth: '500px' }}>
      Lo sentimos, la página que está buscando no existe o ha sido movida. 
      Vuelva al inicio para continuar navegando.
    </p>
    <Link to="/" className="btn-primary">Volver al Inicio</Link>
  </main>
);

export default NotFound;
