import React from 'react';

export default function AlumnoVideos({
  gruposVideos,
  loading,
  expandedVideoCat,
  setExpandedVideoCat
}) {
  return (
    <section className="card module-card">
      <div className="module-head">
        <div>
          <h3 className="card-title">Videos educativos</h3>
        </div>
        {!loading && gruposVideos.length > 0 && (
          <span className="count-pill">
            {gruposVideos.length} {gruposVideos.length === 1 ? 'categoría' : 'categorías'}
          </span>
        )}
      </div>

      {loading ? (
        <div className="skeleton-list" aria-busy="true">
          <span></span>
          <span></span>
        </div>
      ) : (gruposVideos.length ? (
        <div className="video-groups">
          {gruposVideos.map(([categoria, items]) => {
            const open = !!expandedVideoCat[categoria];
            return (
              <article className={`video-group ${open ? 'is-open' : ''}`} key={categoria}>
                <div className="video-group-head">
                  <div className="video-group-info">
                    <div className="video-group-icon" aria-hidden="true">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="6 4 20 12 6 20 6 4" />
                      </svg>
                    </div>
                    <div>
                      <h4>{categoria}</h4>
                      <p>{items.length} videos disponibles</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className={`btn ${open ? 'btn-secondary' : 'btn-primary'} video-toggle-btn`}
                    onClick={() => setExpandedVideoCat(s => ({ ...s, [categoria]: !open }))}
                    aria-expanded={open}
                  >
                    <span>{open ? 'Esconder' : 'Acceder'}</span>
                    <svg
                      className={`chevron-svg ${open ? 'rotated' : ''}`}
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                </div>

                {open && (
                  <div className="video-list">
                    {items.map(video => (
                      <div className="video-item" key={`${video.chatbotId}-${video.nombre}`}>
                        <div className="video-item-head">
                          <h5>{video.nombre}</h5>
                          <span className="category-pill">{video.chatbotNombre}</span>
                        </div>
                        <div className="video-frame">
                          <iframe
                            src={`https://www.youtube.com/embed/${video.youtubeId}`}
                            title={video.nombre}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 6h11a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H4z" />
              <path d="m18 10 4-2v8l-4-2" />
            </svg>
          </div>
          <strong>No tienes videos asignados aun.</strong>
          <span>El material audiovisual aparecera aqui cuando este disponible.</span>
        </div>
      ))}
    </section>
  );
}
