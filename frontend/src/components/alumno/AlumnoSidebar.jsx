import React from 'react';

const Icon = ({ children }) => (
  <svg
    className="sidebar-svg"
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const UserIcon = () => (
  <Icon>
    <path d="M20 21a8 8 0 0 0-16 0" />
    <circle cx="12" cy="8" r="4" />
  </Icon>
);

const ChatIcon = () => (
  <Icon>
    <path d="M21 12a8 8 0 0 1-8 8H6l-3 3v-7a8 8 0 1 1 18-4Z" />
    <path d="M8 12h8" />
    <path d="M8 8h5" />
  </Icon>
);

const VideoIcon = () => (
  <Icon>
    <path d="M4 6h11a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H4z" />
    <path d="m18 10 4-2v8l-4-2" />
  </Icon>
);

const BotIcon = () => (
  <Icon>
    <rect x="5" y="7" width="14" height="12" rx="3" />
    <path d="M12 3v4" />
    <path d="M9 12h.01" />
    <path d="M15 12h.01" />
    <path d="M9 16h6" />
  </Icon>
);

const LogoutIcon = () => (
  <Icon>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </Icon>
);

const CloseIcon = () => (
  <Icon>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </Icon>
);

export default function AlumnoSidebar({
  usuario,
  seccion,
  setSeccion,
  isSidebarOpen,
  setIsSidebarOpen,
  cerrarSesion
}) {
  const initials = `${usuario?.nombre?.[0] || ''}${usuario?.apellido?.[0] || ''}`.toUpperCase() || 'AL';

  const selectSection = (nextSection) => {
    setSeccion(nextSection);
    setIsSidebarOpen(false);
  };

  return (
    <>
      <div
        className={`al-overlay ${isSidebarOpen ? 'active' : ''}`}
        onClick={() => setIsSidebarOpen(false)}
        aria-hidden="true"
      />

      <aside className={`al-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <button
          type="button"
          className="al-sidebar-close"
          onClick={() => setIsSidebarOpen(false)}
          aria-label="Cerrar menu"
        >
          <CloseIcon />
        </button>

        <div className="brand">
          <div className="logo">
            <BotIcon />
          </div>
          <div className="brand-text">
            <span className="brand-top">Campus</span>
            <span className="brand-bottom">Chatbots</span>
          </div>
        </div>

        <div className="user-card">
          <span className="avatar-initials">{initials}</span>
          <div className="user-info">
            <div className="user-name">
              {usuario ? `${usuario.nombre || ''} ${usuario.apellido || ''}`.trim() : 'Estudiante'}
            </div>
            <div className="user-doc">
              {usuario?.tipo_documento || usuario?.numero_documento
                ? `${usuario?.tipo_documento || ''} ${usuario?.numero_documento || ''}`.trim()
                : 'Alumno'}
            </div>
          </div>
        </div>

        <div className="al-nav-group">
          <span className="al-nav-label">Navegación</span>
          <nav className="al-nav" aria-label="Navegación del alumno">
            <button
              type="button"
              className={`nav-item ${seccion === 'perfil' ? 'active' : ''}`}
              onClick={() => selectSection('perfil')}
            >
              <span className="nav-ico"><UserIcon /></span>
              <span className="nav-text">Perfil</span>
            </button>

            <button
              type="button"
              className={`nav-item ${seccion === 'chatbots' ? 'active' : ''}`}
              onClick={() => selectSection('chatbots')}
            >
              <span className="nav-ico"><ChatIcon /></span>
              <span className="nav-text">Chatbots</span>
            </button>

            <button
              type="button"
              className={`nav-item ${seccion === 'otros' ? 'active' : ''}`}
              onClick={() => selectSection('otros')}
            >
              <span className="nav-ico"><VideoIcon /></span>
              <span className="nav-text">Videos</span>
            </button>
          </nav>
        </div>

        <div className="al-sidebar-footer">
          <button type="button" className="btn btn-logout" onClick={cerrarSesion}>
            <LogoutIcon />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>
    </>
  );
}
