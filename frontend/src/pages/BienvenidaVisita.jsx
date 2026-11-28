import React from 'react';
import '../styles/BienvenidaVisita.css';
import '../styles/HeroSection.css';
import useVisita from '../hooks/useVisita';
import VisitaSidebar from '../components/visita/VisitaSidebar';
import VisitaContent from '../components/visita/VisitaContent';

export default function BienvenidaVisita() {
  const {
    seccion,
    config,
    cargando,
    isSidebarOpen,
    error,
    toggleSidebar,
    handleNavClick,
    cerrarSesion
  } = useVisita();

  if (cargando || !config) {
    return (
      <div className="vs-loading visit-loading">
        <div className="vs-loading-card">
          <div className="vs-spinner visit-spinner" aria-hidden="true" />
          <p className="vs-loading-text visit-loading-text">
            {error || "Cargando recursos... ⏳"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="vs-theme">
      <div className={`vs-layout ${isSidebarOpen ? 'sidebar-open' : ''}`}>
        <VisitaSidebar
          config={config}
          seccion={seccion}
          handleNavClick={handleNavClick}
          isSidebarOpen={isSidebarOpen}
          toggleSidebar={toggleSidebar}
          cerrarSesion={cerrarSesion}
        />

        <main className="vs-main">
          <header className="vs-header">
            <div className="vs-header-left">
              <button
                type="button"
                className="vs-menu-toggle"
                onClick={toggleSidebar}
                aria-label="Abrir menú"
                aria-expanded={isSidebarOpen}
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
              <div className="vs-titles">
                <h1>Panel de Visita</h1>
                <p className="vs-subtitle">Explora nuestros recursos educativos.</p>
              </div>
            </div>
            <div className="vs-header-badge" aria-label="Acceso de invitado">
              <span>Acceso Visita</span>
            </div>
          </header>

          <div className="vs-content">
            <VisitaContent seccion={seccion} config={config} />
          </div>
        </main>
      </div>
    </div>
  );
}
