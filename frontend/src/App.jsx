import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';

// 🧩 Páginas
import Login from './pages/Login';
import RegistroAlumno from './pages/RegistroAlumno';
import DashboardAlumno from './pages/DashboardAlumno';
import PanelAlumno from './pages/PanelAlumno';
import PanelAdmin from './pages/PanelAdmin';
import PanelProfesor from './pages/PanelProfesor';
import Inicio from './pages/Inicio';
import VisitasRegistradas from './pages/VisitasRegistradas';
import BienvenidaVisita from './pages/BienvenidaVisita';
import PaginaPrincipal from './pages/PaginaPrincipal';
import LoginInvitado from './pages/LoginInvitado';
import ResetPassword from './pages/ResetPassword';
 
// 🔐 Ruta protegida
import RutaProtegida from './components/RutaProtegida';

// 💅 Estilos
import './App.css';

function NoAutorizado() {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24, textAlign: 'center' }}>
      <h2>Acceso no autorizado</h2>
      <p>No tienes permisos para ver esta sección.</p>
      <div style={{ display: 'flex', gap: 12 }}>
        <Link to="/login">Iniciar sesión</Link>
        <Link to="/">Volver al inicio</Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Redirección raíz */}
          <Route path="/" element={<PaginaPrincipal />} />

          {/* Acceso público */}
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<RegistroAlumno />} />
          <Route path="/inicio" element={<Inicio />} />
          <Route path="/bienvenida-visita" element={<BienvenidaVisita />} />
          <Route path="/login-invitado" element={<LoginInvitado />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Rutas protegidas */}
          <Route
            path="/dashboard"
            element={
              <RutaProtegida rolesPermitidos={['alumno']}>
                <DashboardAlumno />
              </RutaProtegida>
            }
          />

          <Route
            path="/panel-alumno"
            element={
              <RutaProtegida rolesPermitidos={['alumno']}>
                <PanelAlumno />
              </RutaProtegida>
            }
          />

          <Route
            path="/panel-admin"
            element={
              <RutaProtegida rolesPermitidos={['superadmin']}>
                <PanelAdmin />
              </RutaProtegida>
            }
          />
          <Route
            path="/panel-profesor"
            element={
              <RutaProtegida rolesPermitidos={['profesor', 'admin']}>
                <PanelProfesor />
              </RutaProtegida>
            }
          />
          <Route
            path="/visitas-registradas"
            element={
              <RutaProtegida rolesPermitidos={['superadmin']}>
                <VisitasRegistradas />
              </RutaProtegida>
            }
          />

          <Route path="/no-autorizado" element={<NoAutorizado />} />
          <Route path="*" element={<Navigate to="/" replace />} />
 
        </Routes>
      </div>
    </Router>
  );
}

export default App;