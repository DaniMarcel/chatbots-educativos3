import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

import '../styles/PanelAdmin.css';

// Páginas internas
import RegistroAlumno from './RegistroAlumno';
import RegistroAdmin from './RegistroAdmin';
import CargarAlumnos from './CargarAlumnos';
import GestionarUsuarios from './GestionarUsuarios';
import VisitasRegistradas from './VisitasRegistradas';
import EditarPanelVisita from './EditarPanelVisita';

const Icon = ({ children, size = 18 }) => (
  <svg
    width={size}
    height={size}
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

const Icons = {
  shield: () => (
    <Icon size={20}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </Icon>
  ),
  chatbot: () => (
    <Icon>
      <rect x="4" y="6" width="16" height="13" rx="3" />
      <path d="M12 2v4" />
      <path d="M8 11h.01" />
      <path d="M16 11h.01" />
      <path d="M8 15h8" />
    </Icon>
  ),
  addStudent: () => (
    <Icon>
      <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="8.5" cy="7" r="4" />
      <path d="M20 8v6" />
      <path d="M23 11h-6" />
    </Icon>
  ),
  addTeacher: () => (
    <Icon>
      <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4z" />
      <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
      <path d="M19 4v4" />
      <path d="M21 6h-4" />
    </Icon>
  ),
  users: () => (
    <Icon>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </Icon>
  ),
  editGuest: () => (
    <Icon>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </Icon>
  ),
  upload: () => (
    <Icon>
      <path d="M12 3v12" />
      <path d="m7 8 5-5 5 5" />
      <path d="M5 21h14" />
    </Icon>
  ),
  visits: () => (
    <Icon>
      <path d="M3 3v18h18" />
      <path d="m7 16 4-5 3 3 5-7" />
    </Icon>
  ),
  menu: () => (
    <Icon size={20}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </Icon>
  ),
  close: () => (
    <Icon size={19}>
      <path d="m6 6 12 12" />
      <path d="m18 6-12 12" />
    </Icon>
  ),
  logout: () => (
    <Icon>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </Icon>
  ),
};

const VIEW_META = {
  inicio: {
    title: 'Página Chatbots',
    subtitle: 'Accede y supervisa la plataforma interactiva de chatbots educativos.',
  },
  registroAlumno: {
    title: 'Registrar Alumno',
    subtitle: 'Incorpora un nuevo estudiante al sistema con sus datos académicos.',
  },
  registroAdmin: {
    title: 'Registrar Profesor',
    subtitle: 'Crea cuentas docentes y configura los permisos de administración.',
  },
  usuarios: {
    title: 'Gestionar Usuarios',
    subtitle: 'Administra alumnos y profesores, aplica filtros y exporta planillas.',
  },
  editarPanelVisita: {
    title: 'Editar Panel Visita',
    subtitle: 'Configura la bienvenida, chatbots y videos visibles para invitados.',
  },
  cargarAlumnos: {
    title: 'Cargar desde archivo',
    subtitle: 'Importa listados masivos de alumnos desde archivos Excel.',
  },
  visitas: {
    title: 'Visitas Registradas',
    subtitle: 'Revisa y exporta el historial de visitantes de la plataforma.',
  },
};

function PanelAdmin() {
  // Vista por defecto: 'inicio' (iframe)
  const [vistaActiva, setVistaActiva] = useState('inicio');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // Leemos rol desde localStorage para mostrar/ocultar opciones
  const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');
  const esSuper = usuario?.rol === 'superadmin';
  const esAdmin = usuario?.rol === 'admin';

  const displayName =
    [usuario?.nombre, usuario?.apellido].filter(Boolean).join(' ') ||
    usuario?.correo ||
    'Administrador';

  const initials =
    [usuario?.nombre, usuario?.apellido]
      .filter(Boolean)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || (esSuper ? 'SA' : 'AD');

  const roleLabel = esSuper ? 'Superadmin' : esAdmin ? 'Administrador' : usuario?.rol || 'Admin';

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    try {
      const decoded = jwtDecode(token);
      // Permitir acceso a superadmin y admin
      if (!['superadmin', 'admin'].includes(decoded.rol)) {
        navigate('/no-autorizado');
      }
    } catch (error) {
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSidebarOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const handleSelectView = (key) => {
    setVistaActiva(key);
    setSidebarOpen(false);
  };

  const navGroups = useMemo(
    () => [
      {
        label: 'Plataforma',
        items: [{ key: 'inicio', label: 'Página Chatbots', icon: Icons.chatbot }],
      },
      {
        label: 'Gestión de Usuarios',
        items: [
          { key: 'registroAlumno', label: 'Registrar Alumno', icon: Icons.addStudent },
          ...(esSuper || esAdmin
            ? [{ key: 'registroAdmin', label: 'Registrar Profesor', icon: Icons.addTeacher }]
            : []),
          { key: 'usuarios', label: 'Gestionar Usuarios', icon: Icons.users },
          { key: 'cargarAlumnos', label: 'Cargar desde archivo', icon: Icons.upload },
        ],
      },
      {
        label: 'Panel de Visita',
        items: [
          { key: 'editarPanelVisita', label: 'Editar Panel Visita', icon: Icons.editGuest },
          { key: 'visitas', label: 'Visitas Registradas', icon: Icons.visits },
        ],
      },
    ],
    [esSuper, esAdmin]
  );

  const activeMeta = VIEW_META[vistaActiva] || VIEW_META.inicio;

  return (
    <div className={`admin-panel ${sidebarOpen ? 'sidebar-open' : ''}`}>
      <div
        className="admin-sidebar-backdrop"
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      <aside className="admin-sidebar" aria-label="Navegación del administrador">
        <div className="admin-brand">
          <span className="admin-brand-mark">
            <Icons.shield />
          </span>
          <div className="admin-brand-text">
            <h2>Panel Administrador</h2>
            <span>Campus Chatbots</span>
          </div>
          <button
            type="button"
            className="admin-sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Cerrar menú"
          >
            <Icons.close />
          </button>
        </div>

        <div className="admin-identity">
          <span className="admin-avatar">{initials}</span>
          <div className="admin-identity-info">
            <strong title={displayName}>{displayName}</strong>
            <span className="admin-identity-badge">{roleLabel}</span>
          </div>
        </div>

        <nav className="admin-nav">
          {navGroups.map((group) => (
            <div className="admin-nav-group" key={group.label}>
              <span className="admin-nav-label">{group.label}</span>
              <ul>
                {group.items.map((item) => {
                  const ItemIcon = item.icon;
                  const isActive = vistaActiva === item.key;
                  return (
                    <li
                      key={item.key}
                      className={isActive ? 'active' : ''}
                    >
                      <button
                        type="button"
                        className={`admin-nav-btn ${isActive ? 'active' : ''}`}
                        onClick={() => handleSelectView(item.key)}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        <span className="admin-nav-icon">
                          <ItemIcon />
                        </span>
                        <span>{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <button type="button" className="logout-button" onClick={handleLogout}>
          <Icons.logout />
          <span>Cerrar sesión</span>
        </button>
      </aside>

      <div className="admin-workspace">
        <header className="admin-topbar">
          <button
            type="button"
            className="admin-menu-toggle"
            onClick={() => setSidebarOpen(true)}
            aria-label="Abrir menú"
          >
            <Icons.menu />
          </button>

          <div className="admin-topbar-heading">
            <h1>{activeMeta.title}</h1>
            <p>{activeMeta.subtitle}</p>
          </div>

          <div className="admin-topbar-user">
            <span className="admin-role-pill">{roleLabel}</span>
            <div className="admin-topbar-identity">
              <span className="admin-topbar-avatar">{initials}</span>
              <div className="admin-topbar-meta">
                <strong title={displayName}>{displayName}</strong>
                <span>{usuario?.correo || 'Sesión activa'}</span>
              </div>
            </div>
          </div>
        </header>

        <main className="admin-main">
          {vistaActiva === 'inicio' && (
            <section className="admin-view admin-embed-card">
              <div className="iframe-wrapper">
                <iframe
                  src="https://aipoweredchatbot-production.up.railway.app/"
                  allowFullScreen
                  title="IframePanelAdmin"
                />
              </div>
            </section>
          )}

          {vistaActiva === 'registroAlumno' && (
            <div className="admin-view">
              <RegistroAlumno />
            </div>
          )}

          {/* Ahora RegistroAdmin está disponible para superadmin y admin */}
          {vistaActiva === 'registroAdmin' && (esSuper || esAdmin) && (
            <div className="admin-view">
              <RegistroAdmin />
            </div>
          )}

          {vistaActiva === 'usuarios' && (
            <div className="admin-view">
              <GestionarUsuarios />
            </div>
          )}

          {vistaActiva === 'editarPanelVisita' && (
            <div className="admin-view">
              <EditarPanelVisita />
            </div>
          )}

          {vistaActiva === 'cargarAlumnos' && (
            <div className="admin-view">
              <CargarAlumnos />
            </div>
          )}

          {vistaActiva === 'visitas' && (
            <div className="admin-view">
              <VisitasRegistradas />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default PanelAdmin;
