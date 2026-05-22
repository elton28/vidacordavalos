import img6 from '../assets/6.JPG';

const Investigacion = () => (
  <main>
    <section 
      className="hero" 
      style={{ 
        backgroundImage: `url(${img6})`,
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
      <h1 style={{ textShadow: '2px 2px 15px rgba(0, 0, 0, 0.8)' }}>Investigación y Producción Científica</h1>
      <p style={{ textShadow: '1px 1px 10px rgba(0, 0, 0, 0.8)', fontWeight: '600' }}>
        Generando evidencia clínica aplicada a la realidad cardiovascular del Ecuador.
      </p>
    </section>

    <section className="welcome-section">
      <div className="welcome-content">
        <h2>Dr. Simón Vicente Dávalos Cordero</h2>
        <p style={{ fontWeight: '600', color: '#0047AB', marginBottom: '15px' }}>Investigador Acreditado por la SENESCYT</p>
        <p>
          Con una trayectoria enfocada en la generación de evidencia clínica, el Dr. Dávalos Cordero traduce el rigor científico 
          en beneficios directos para la precisión diagnóstica y la prevención primaria. Su labor asegura que los protocolos 
          aplicados en <strong>VidaCor</strong> estén a la vanguardia de la medicina basada en evidencia.
        </p>
      </div>
    </section>

    <section className="features">
      <div className="welcome-content" style={{ marginBottom: '40px', textAlign: 'center' }}>
        <h2 style={{ color: '#0047AB' }}>Líneas de Investigación Principal</h2>
      </div>
      <div className="features-grid">
        <div className="feature-item">
          <span className="feature-icon" style={{ textAlign: 'center', display: 'block' }}>🌍</span>
          <h3 style={{ color: '#0047AB' }}>Epidemiología Cardiovascular Local</h3>
          <p>
            Estudio profundo de la prevalencia y comportamiento de factores de riesgo como hipertensión, 
            diabetes y dislipidemia, específicamente en poblaciones de altura.
          </p>
        </div>

        <div className="feature-item">
          <span className="feature-icon" style={{ textAlign: 'center', display: 'block' }}>⚙️</span>
          <h3 style={{ color: '#0047AB' }}>Optimización de Diagnóstico No Invasivo</h3>
          <p>
            Evaluación y validación de protocolos avanzados en ecocardiografía, pruebas de esfuerzo y 
            monitoreo ambulatorio (MAPA y Holter) para garantizar la máxima precisión.
          </p>
        </div>

        <div className="feature-item">
          <span className="feature-icon" style={{ textAlign: 'center', display: 'block' }}>🎓</span>
          <h3 style={{ color: '#0047AB' }}>Prevención Primaria y Educación</h3>
          <p>
            Investigación sobre el impacto de la intervención educativa en la adherencia al tratamiento 
            y la reducción efectiva de eventos coronarios en nuestros pacientes.
          </p>
        </div>

        <div className="feature-item">
          <span className="feature-icon" style={{ textAlign: 'center', display: 'block' }}>🤝</span>
          <h3 style={{ color: '#0047AB' }}>Colaboración Multicéntrica</h3>
          <p>
            Participación activa en redes regionales de investigación para el análisis comparativo de 
            patologías cardiovasculares en toda América Latina.
          </p>
        </div>

        <div className="feature-item">
          <span className="feature-icon" style={{ textAlign: 'center', display: 'block' }}>📡</span>
          <h3 style={{ color: '#0047AB' }}>Telecardiología y Monitoreo Remoto</h3>
          <p>
            Desarrollo de protocolos para el seguimiento de pacientes mediante dispositivos portátiles, 
            asegurando una vigilancia continua fuera del entorno hospitalario convencional.
          </p>
        </div>

        <div className="feature-item">
          <span className="feature-icon" style={{ textAlign: 'center', display: 'block' }}>🏃‍♂️</span>
          <h3 style={{ color: '#0047AB' }}>Cardiología Deportiva y Fisiología</h3>
          <p>
            Investigación sobre la adaptación cardíaca al ejercicio de alto rendimiento, 
            previniendo complicaciones y optimizando el desempeño cardiovascular en atletas.
          </p>
        </div>
      </div>
    </section>

    <section className="welcome-section" style={{ marginTop: '0', backgroundColor: '#f8fafc' }}>
      <div className="welcome-content">
        <h2 style={{ color: '#0047AB' }}>Compromiso Académico</h2>
        <p>
          Como parte del cuerpo de investigadores nacionales, el Dr. Dávalos contribuye activamente al desarrollo 
          de guías clínicas y consensos. Este compromiso garantiza que cada tratamiento y diagnóstico impartido en 
          <strong> VidaCor</strong> esté alineado con los últimos estándares internacionales y la evidencia científica más reciente.
        </p>
      </div>
    </section>

    <section style={{ padding: '60px 20px', backgroundColor: '#fff', textAlign: 'center' }}>
      <p style={{ fontStyle: 'italic', fontSize: '1.5rem', color: '#0047AB', maxWidth: '800px', margin: '0 auto' }}>
        "La ciencia es el pilar de nuestra precisión; su salud, el objetivo de nuestra investigación."
      </p>
    </section>
  </main>
);

export default Investigacion;
