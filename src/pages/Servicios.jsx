import img9 from '../assets/9.jpg';

// Importación de logos de estudios
import logoConsulta from '../assets/Logos de estudios/Consulta Cardiológica.png';
import logoEsfuerzo from '../assets/Logos de estudios/Prueba de Esfuerzo.png';
import logoDoppler from '../assets/Logos de estudios/Eco Doppler.png';
import logoEspirometria from '../assets/Logos de estudios/Espirometría.png';
import logoElectro from '../assets/Logos de estudios/Electrocardiograma.png';
import logoHolter from '../assets/Logos de estudios/Holter de Arritmia.png';
import logoEco from '../assets/Logos de estudios/Ecocardiograma.png';
import logoMapa from '../assets/Logos de estudios/MAPA.png';
import logoDomicilio from '../assets/Logos de estudios/Estudios a Domicilio.png';

const Servicios = () => {
  const services = [
    { 
      title: "Consulta Cardiológica", 
      icon: logoConsulta, 
      desc: "Valoración clínica integral orientada a la detección temprana, diagnóstico y tratamiento de patologías cardiovasculares. Incluye anamnesis detallada y exploración física para establecer protocolos de prevención primaria y secundaria." 
    },
    { 
      title: "Prueba de Esfuerzo", 
      icon: logoEsfuerzo, 
      desc: "Estudio ergométrico computarizado bajo protocolos estandarizados. Permite evaluar la reserva coronaria, la capacidad funcional y detectar isquemia miocárdica o arritmias inducidas por el esfuerzo físico controlado." 
    },
    { 
      title: "Eco Doppler", 
      icon: logoDoppler, 
      desc: "Exploración hemodinámica no invasiva de los ejes arteriales y venosos. Especializado en Doppler carotídeo, vertebral y periférico para la detección de placas ateroscleróticas, estenosis y trastornos del flujo sanguíneo." 
    },
    { 
      title: "Espirometría", 
      icon: logoEspirometria, 
      desc: "Prueba de función pulmonar que mide volúmenes y capacidades respiratorias. Esencial para el diagnóstico diferencial de disnea y el seguimiento de patologías obstructivas o restrictivas, fundamental en la evaluación integral cardiopulmonar." 
    },
    { 
      title: "Electrocardiograma", 
      icon: logoElectro, 
      desc: "Registro digital de alta resolución de la actividad eléctrica del miocardio en 12 derivaciones. Permite identificar trastornos del ritmo, bloqueos de conducción y signos de hipertrofia o isquemia miocárdica aguda y crónica." 
    },
    { 
      title: "Holter de Arritmia", 
      icon: logoHolter, 
      desc: "Monitoreo electrocardiográfico ambulatorio continuo de 24 horas. Fundamental para la detección de arritmias paroxísticas, evaluación de episodios de síncope o palpitaciones y control de la eficacia de tratamientos antiarrítmicos." 
    },
    { 
      title: "Ecocardiograma", 
      icon: logoEco, 
      desc: "Imagenología ultrasónica transtorácica en tiempo real. Evaluación precisa de la anatomía valvular, dimensiones de cavidades cardíacas y función sistólica/diastólica mediante la medición de la fracción de eyección (FEVI)." 
    },
    { 
      title: "MAPA", 
      icon: logoMapa, 
      desc: "Monitoreo Ambulatorio de la Presión Arterial durante un ciclo circadiano completo (24h). Permite diagnosticar hipertensión de bata blanca, hipertensión enmascarada y definir el perfil de riesgo cardiovascular del paciente." 
    },
    { 
      title: "Estudios a Domicilio", 
      icon: logoDomicilio, 
      desc: "Servicio de diagnóstico móvil con tecnología portátil de alta gama. Desplazamos equipamiento médico especializado para realizar estudios cardiológicos con la misma precisión técnica en la comodidad de su hogar u oficina." 
    },
  ];

  return (
    <main>
      <section 
        className="hero" 
        style={{ 
          backgroundImage: `url(${img9})`,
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
        <h1 style={{ textShadow: '2px 2px 15px rgba(0, 0, 0, 0.8)' }}>Nuestros Servicios</h1>
        <p style={{ textShadow: '1px 1px 10px rgba(0, 0, 0, 0.8)', fontWeight: '600' }}>
          Diagnóstico No Invasivo con tecnología médica de punta.
        </p>
      </section>

      <section className="welcome-section">
        <div className="welcome-content">
          <h2>Equipamiento de Alta Tecnología</h2>
          <p>
            Contamos con equipos médicos modernos y calibrados para garantizar 
            resultados precisos en cada uno de nuestros estudios.
          </p>
        </div>
      </section>

      <section className="features" style={{ backgroundColor: '#fff', paddingBottom: '80px' }}>
        <div className="features-grid">
          {services.map((service, index) => (
            <div key={index} className="feature-item" style={{ padding: '40px 30px' }}>
              <img 
                src={service.icon} 
                alt={service.title} 
                className="feature-icon" 
                style={{ width: '80px', height: '80px', objectFit: 'contain', margin: '0 auto 15px', display: 'block' }} 
              />
              <h3 style={{ fontSize: '1.4rem', marginBottom: '15px', color: '#0047AB' }}>{service.title}</h3>
              <p style={{ color: '#64748b', fontSize: '0.95rem', lineHeight: '1.6' }}>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Servicios;
