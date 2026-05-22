import { useState } from 'react';
import nosotrosImg from '../assets/nosotros.jpg';
import davalosImg from '../assets/davalos.jpg';
import eltonImg from '../assets/elton.jpg';

import img1 from '../assets/1.JPG';
import img2 from '../assets/2.JPG';
import img3 from '../assets/3.JPG';
import img4 from '../assets/4.JPG';
import img5 from '../assets/5.JPG';
import img6 from '../assets/6.JPG';
import img7 from '../assets/7.JPG';
import img8 from '../assets/8.JPG';

const Nosotros = () => {
  const [selectedImg, setSelectedImg] = useState(null);
  const instalaciones = [img1, img2, img3, img4, img5, img6, img7, img8];

  return (
    <main>
      {selectedImg && (
        <div className="modal-overlay" onClick={() => setSelectedImg(null)}>
          <img src={selectedImg} alt="Instalación Full" className="modal-content" />
        </div>
      )}

      <section 
        className="hero" 
        style={{ 
          backgroundImage: `url(${nosotrosImg})`,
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
        <h1 style={{ textShadow: '2px 2px 15px rgba(0, 0, 0, 0.8)' }}>Sobre Nosotros</h1>
        <p style={{ textShadow: '1px 1px 10px rgba(0, 0, 0, 0.8)', fontWeight: '600' }}>
          Conozca al equipo y la tecnología detrás de VidaCor.
        </p>
      </section>

      <section className="welcome-section">
        <div className="welcome-content">
          <h2>Excelencia en Cardiología</h2>
          <p>
            Desde 2016, VidaCor se ha consolidado como un centro de referencia en el diagnóstico 
            no invasivo de enfermedades cardiovasculares en Quito. Nuestra prioridad es 
            combinar la precisión tecnológica con la calidez humana.
          </p>
        </div>
      </section>

      <section className="features">
        <div className="features-grid" style={{maxWidth: '1000px'}}>
          <div className="feature-item">
            <span className="feature-icon">🎯</span>
            <h3>Nuestra Misión</h3>
            <p>Brindar diagnósticos precisos mediante técnicas no invasivas, mejorando la calidad de vida de nuestros pacientes.</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">👁️</span>
            <h3>Nuestra Visión</h3>
            <p>Ser líderes en innovación cardiológica y tecnología diagnóstica en el Ecuador.</p>
          </div>
        </div>
      </section>

      <section className="welcome-section" style={{ marginTop: '0', borderRadius: '0', boxShadow: 'none' }}>
        <div className="welcome-content">
          <h2 style={{ color: '#0047AB' }}>Nuestro Equipo Profesional</h2>
          <p>Expertos comprometidos con su salud cardiovascular.</p>
        </div>
      </section>

      <section className="features" style={{ backgroundColor: '#fff', paddingBottom: '40px' }}>
        <div className="features-grid" style={{ marginTop: '0' }}>
          <div className="feature-item">
            <img src={davalosImg} alt="Dr. Vicente Dávalos Cordero" className="team-img" />
            <h3>Dr. Vicente Dávalos Cordero</h3>
            <p style={{ fontWeight: 'bold', color: '#0047AB' }}>Médico Cardiólogo</p>
            <p>Especialista en diagnóstico y tratamiento de enfermedades cardiovasculares.</p>
          </div>
          <div className="feature-item">
            <img src={eltonImg} alt="Elton Terán Palencia" className="team-img" />
            <h3>Elton Terán Palencia</h3>
            <p style={{ fontWeight: 'bold', color: '#0047AB' }}>Técnico Superior</p>
            <p>Especialista en el área Cardiopulmonar y estudios técnicos.</p>
          </div>
        </div>
      </section>

      <section className="welcome-section" style={{ marginTop: '0', borderRadius: '0', boxShadow: 'none' }}>
        <div className="welcome-content">
          <h2 style={{ color: '#0047AB' }}>Nuestras Instalaciones</h2>
          <p>Ambientes modernos y confortables diseñados para su bienestar.</p>
        </div>
      </section>

      <section className="features" style={{ backgroundColor: '#fff', paddingBottom: '80px' }}>
        <div className="gallery-grid">
          {instalaciones.map((img, index) => (
            <img 
              key={index} 
              src={img} 
              alt={`Instalación ${index + 1}`} 
              className="gallery-item"
              onClick={() => setSelectedImg(img)}
            />
          ))}
        </div>
      </section>
    </main>
  );
};

export default Nosotros;
