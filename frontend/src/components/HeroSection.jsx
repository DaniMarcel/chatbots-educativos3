// src/components/HeroSection.jsx
import React from 'react';
import '../styles/HeroSection.css';

const heroBlocksData = [
  {
    title: 'Horarios y Aranceles',
    image: '/horarios_aranceles.png',
    pdf: '/horarios_aranceles.pdf', // Ruta al PDF en la carpeta public
  },
  {
    title: 'Cursos y Talleres',
    image: '/cursos_talleres.jpg',
    pdf: '/cursos_cortos.pdf', // Ruta al PDF en la carpeta public
  },
  {
    title: 'Malla Masoterapia 2026',
    image: '/descargar_malla.png',
    pdf: '/malla_masoterapia_2026.pdf', // Ruta al PDF en la carpeta public
  },
];

const DownloadIcon = () => (
  <svg
    className="hero-download-icon"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const HeroSection = () => {
  return (
    <section className="hero-section" aria-label="Documentos descargables">
      {heroBlocksData.map((block, index) => (
        <article key={index} className={`hero-block block-${index + 1}`}>
          <div className="hero-block-header">
            <h2>{block.title}</h2>
          </div>

          <a
            href={block.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-image-link"
            aria-label={`Descargar ${block.title}`}
          >
            <img src={block.image} alt={block.title} />
          </a>

          <div className="hero-block-footer">
            <a
              href={block.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-download-btn"
            >
              <DownloadIcon />
              <span>Descargar</span>
            </a>
          </div>
        </article>
      ))}
    </section>
  );
};

export default HeroSection;
