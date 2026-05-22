import fachadaImg from '../assets/fachada.jpg';

const Contacto = () => (
  <main>
    {/* Hero Section */}
    <section 
      className="hero" 
      style={{ 
        backgroundImage: `url(${fachadaImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'scroll',
        padding: '120px 20px',
        textAlign: 'center'
      }}
    >
      <h1 style={{ textShadow: '2px 2px 15px rgba(0, 0, 0, 0.8)', fontSize: '3.5rem' }}>Contacto y Ubicación</h1>
      <p style={{ textShadow: '1px 1px 10px rgba(0, 0, 0, 0.8)', fontWeight: '600', fontSize: '1.3rem' }}>
        Estamos a su disposición para coordinar su atención cardiológica especializada vía WhatsApp.
      </p>
    </section>

    {/* Info Cards Grid */}
    <section style={{ padding: '80px 20px', backgroundColor: '#f8fafc' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '30px'
        }}>
          
          {/* Contact Info Card */}
          <div className="feature-item" style={{ textAlign: 'left', padding: '40px' }}>
            <h3 style={{ color: '#0047AB', marginBottom: '25px', fontSize: '1.8rem', borderBottom: '2px solid #f1f5f9', paddingBottom: '10px' }}>Información Directa</h3>
            <div style={{ marginBottom: '20px' }}>
              <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>📍 Ubicación Principal</p>
              <p style={{ color: '#64748b' }}>Cochapata E13-57 y Abascal, Edificio Aranjuez, Planta Baja. Quito, Ecuador.</p>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>📞 Líneas de Atención</p>
              <p style={{ color: '#64748b' }}>Celular: 0987995596<br/>PBX: (02) 2261545</p>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>✉️ Correo Electrónico</p>
              <p style={{ color: '#64748b' }}>vidacor16@gmail.com</p>
            </div>
            <a 
              href="https://wa.me/593987995596" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary" 
              style={{ display: 'inline-block', backgroundColor: '#25D366', color: 'white', marginTop: '10px', width: '100%', textAlign: 'center', fontWeight: 'bold' }}
            >
              Agendar Cita por WhatsApp
            </a>
          </div>

          {/* Business Hours Card */}
          <div className="feature-item" style={{ textAlign: 'left', padding: '40px' }}>
            <h3 style={{ color: '#0047AB', marginBottom: '25px', fontSize: '1.8rem', borderBottom: '2px solid #f1f5f9', paddingBottom: '10px' }}>Horarios de Atención</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', paddingBottom: '10px', borderBottom: '1px solid #f8fafc' }}>
              <span style={{ fontWeight: '600' }}>Lunes a Viernes:</span>
              <span style={{ color: '#64748b' }}>08:00 AM - 06:00 PM</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', paddingBottom: '10px', borderBottom: '1px solid #f8fafc' }}>
              <span style={{ fontWeight: '600' }}>Sábados:</span>
              <span style={{ color: '#ef4444', fontWeight: 'bold' }}>Cerrado</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '25px' }}>
              <span style={{ fontWeight: '600' }}>Domingos:</span>
              <span style={{ color: '#ef4444', fontWeight: 'bold' }}>Cerrado</span>
            </div>
            <p style={{ fontSize: '0.9rem', color: '#64748b', fontStyle: 'italic', backgroundColor: '#eff6ff', padding: '15px', borderRadius: '10px' }}>
              * La atención se realiza exclusivamente bajo cita previa coordinada por nuestros canales digitales.
            </p>
          </div>

          {/* Map Card */}
          <div className="feature-item" style={{ padding: '10px', overflow: 'hidden', minHeight: '400px' }}>
            <iframe 
              title="Ubicación VidaCor"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.791523498369!2d-78.4777!3d-0.1775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a7a3a8b9f9f%3A0x7a8b9f9f9f9f9f9f!2sCochapata%20E13-57%2C%20Quito!5e0!3m2!1ses!2sec!4v1700000000000!5m2!1ses!2sec" 
              width="100%" 
              height="100%" 
              style={{ border: 0, borderRadius: '15px', minHeight: '380px' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>

    {/* Footer Quote */}
    <section style={{ padding: '60px 20px', textAlign: 'center', backgroundColor: '#fff' }}>
      <p style={{ fontStyle: 'italic', fontSize: '1.3rem', color: '#64748b', maxWidth: '800px', margin: '0 auto' }}>
        "Su bienestar cardiovascular comienza con una comunicación clara y una atención oportuna."
      </p>
    </section>
  </main>
);

export default Contacto;
