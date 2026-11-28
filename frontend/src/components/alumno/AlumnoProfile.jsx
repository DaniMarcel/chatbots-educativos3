import React from 'react';

export default function AlumnoProfile({ usuario, estadoCuentaTexto, riskClass, deudaLabel, riesgo }) {
  if (!usuario) return null;

  const initials = `${usuario.nombre?.[0] || ''}${usuario.apellido?.[0] || ''}`.toUpperCase() || 'AL';

  return (
    <div className="student-profile">
      <section className="profile-hero">
        <div className="profile-hero-main">
          <div className="profile-avatar" aria-hidden="true">
            {initials}
          </div>
          <div className="profile-hero-copy">
            <h2>{usuario.nombre} {usuario.apellido}</h2>
            <div className="profile-meta-row">
              <span className="profile-meta-item">
                {usuario.tipo_documento} {usuario.numero_documento}
              </span>
              {usuario.semestre && (
                <span className="profile-meta-chip">Semestre {usuario.semestre}</span>
              )}
              {usuario.jornada && (
                <span className="profile-meta-chip">{usuario.jornada}</span>
              )}
            </div>
          </div>
        </div>

        <span className={`account-pill ${estadoCuentaTexto === 'Suspendido' ? 'is-bad' : 'is-ok'}`}>
          {estadoCuentaTexto}
        </span>
      </section>

      <div className="cards-grid">
        <section className="card">
          <div className="card-section-head">
            <h3 className="card-title">Información personal</h3>
          </div>
          <div className="kv-grid">
            <div className="kv">
              <span className="k">Nombre</span>
              <span className="v">{usuario.nombre} {usuario.apellido}</span>
            </div>
            <div className="kv">
              <span className="k">Documento</span>
              <span className="v">{usuario.tipo_documento} {usuario.numero_documento}</span>
            </div>
            <div className="kv">
              <span className="k">Jornada</span>
              <span className="v">{usuario.jornada || '-'}</span>
            </div>
            <div className="kv">
              <span className="k">Semestre</span>
              <span className="v">{usuario.semestre || '-'}</span>
            </div>
          </div>
        </section>

        <section className="card">
          <div className="card-section-head">
            <h3 className="card-title">Contacto</h3>
          </div>
          <div className="kv-grid">
            <div className="kv">
              <span className="k">Correo</span>
              <span className="v">{usuario.correo || '-'}</span>
            </div>
            <div className="kv">
              <span className="k">Teléfono</span>
              <span className="v">{usuario.telefono || 'No registrado'}</span>
            </div>
          </div>
        </section>

        <section className="card span-2">
          <div className="card-section-head">
            <h3 className="card-title">Estado financiero</h3>
          </div>
          <div className="kv-grid">
            <div className="kv">
              <span className="k">Estado de cuenta</span>
              <span className={`v ${estadoCuentaTexto === 'Suspendido' ? 'status-bad' : 'status-ok'}`}>
                {estadoCuentaTexto}
              </span>
            </div>
            <div className="kv">
              <span className="k">{deudaLabel}</span>
              <span className="v">
                <span className={riskClass}>
                  {(riesgo || '-').toUpperCase()}
                </span>
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
