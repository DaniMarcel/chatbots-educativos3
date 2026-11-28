import React from 'react';
import HeroSection from '../HeroSection';

export default function VisitaContent({ seccion, config }) {
  if (seccion === 'inicio') {
    return (
      <div className="vs-home-stack">
        <section className="vs-card vs-welcome-card">
          <div className="vs-welcome-eyebrow">Bienvenido</div>
          <h2 className="vs-welcome-title">{config.welcome.title}</h2>
          <p className="vs-welcome-text">{config.welcome.text}</p>
        </section>
        <HeroSection />
      </div>
    );
  }

  if (seccion === 'videos') {
    return (
      <section className="vs-card vs-videos-section">
        <div className="vs-card-header">
          <div>
            <h3 className="vs-card-title">Videos Educativos</h3>
            <p className="vs-card-subtitle">
              Contenido audiovisual seleccionado para conocer nuestra formación.
            </p>
          </div>
          {config.videos.length > 0 && (
            <span className="vs-count-pill">
              {config.videos.length} {config.videos.length === 1 ? 'video' : 'videos'}
            </span>
          )}
        </div>

        {config.videos.length > 0 ? (
          <div className="vs-videos-grid">
            {config.videos.map(video => (
              <article key={video._id} className="vs-video-card">
                <div className="vs-video-aspect">
                  <iframe
                    src={video.videoUrl}
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="vs-video-info">
                  <h4 className="vs-video-title">{video.title}</h4>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="vs-empty-state">
            <p>No hay videos disponibles en este momento.</p>
          </div>
        )}
      </section>
    );
  }

  // Handle chatbot sections
  const chatbot = config.chatbots.find(cb => cb._id === seccion);
  if (chatbot) {
    return (
      <section className="vs-card vs-chatbot-card">
        <div className="vs-chatbot-header">
          <div className="vs-chatbot-title-wrap">
            <h3 className="vs-card-title">{chatbot.title}</h3>
          </div>
          <span className="vs-chatbot-pill">Asistente en línea</span>
        </div>
        <div className="vs-iframe-wrap">
          <iframe
            src={chatbot.iframeUrl}
            title={chatbot.title}
            frameBorder="0"
            allow="clipboard-write; microphone; camera; geolocation; fullscreen; autoplay; encrypted-media"
            sandbox="allow-downloads allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-storage-access-by-user-activation"
            referrerPolicy="no-referrer-when-downgrade"
            loading="lazy"
          />
        </div>
      </section>
    );
  }

  return null;
}
