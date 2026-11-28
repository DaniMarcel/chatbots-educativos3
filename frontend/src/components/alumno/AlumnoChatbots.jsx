import React from 'react';

export default function AlumnoChatbots({
  chatbots,
  loading,
  lastLoadedAt,
  activeIframeSrc,
  updateActiveIframeSrc,
  setExpandedVideoCat
}) {
  return (
    <section className="card module-card">
      <div className="card-head module-head">
        <div>
          <h3 className="card-title">Chatbots asignados</h3>
        </div>
        <div className="module-head-meta">
          {!loading && chatbots.length > 0 && (
            <span className="count-pill">
              {chatbots.length} {chatbots.length === 1 ? 'módulo' : 'módulos'}
            </span>
          )}
          {lastLoadedAt && (
            <span className="hint small">
              Actualizado {lastLoadedAt.toLocaleTimeString()}
            </span>
          )}
        </div>
      </div>

      {loading ? (
        <div className="skeleton-list" aria-busy="true">
          <span></span>
          <span></span>
          <span></span>
        </div>
      ) : (chatbots.length ? (
        <div className="chatbot-list">
          {chatbots.map((chatbot) => {
            const open = activeIframeSrc === chatbot.embedUrl;
            return (
              <article className={`chatbot-row ${open ? 'is-open' : ''}`} key={chatbot._id}>
                <div className="chatbot-row-main">
                  <div className="chatbot-mark" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 12a8 8 0 0 1-8 8H6l-3 3v-7a8 8 0 1 1 18-4Z" />
                      <path d="M8 12h8" />
                      <path d="M8 8h5" />
                    </svg>
                  </div>
                  <div className="chatbot-copy">
                    <h4>{chatbot.nombre}</h4>
                    <div className="chatbot-tags">
                      <span className="category-pill">{chatbot.categoria}</span>
                      {open && <span className="live-pill">En uso</span>}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className={`btn ${open ? 'btn-secondary' : 'btn-primary'} chatbot-action`}
                  onClick={() => {
                    const newSrc = open ? null : chatbot.embedUrl;
                    updateActiveIframeSrc(newSrc);
                    if (!newSrc) setExpandedVideoCat({});
                  }}
                >
                  {open ? 'Cerrar' : 'Acceder'}
                </button>

                {open && (
                  <div className="chatbot-frame-wrap">
                    <div className="chatbot-frame-bar">
                      <span className="chatbot-frame-title">{chatbot.nombre}</span>
                      <span className="chatbot-frame-badge">Sesión activa</span>
                    </div>
                    <div className="chatbot-frame">
                      <iframe
                        title={chatbot.nombre}
                        src={chatbot.embedUrl}
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        allow="clipboard-write; microphone; camera"
                        sandbox="allow-downloads allow-scripts allow-same-origin allow-popups allow-forms"
                        key={chatbot.embedUrl}
                      />
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12a8 8 0 0 1-8 8H6l-3 3v-7a8 8 0 1 1 18-4Z" />
              <path d="M8 12h8" />
              <path d="M8 8h5" />
            </svg>
          </div>
          <strong>No tienes chatbots asignados aun.</strong>
          <span>Cuando tu profesor habilite un modulo, aparecera en esta seccion.</span>
        </div>
      ))}
    </section>
  );
}
