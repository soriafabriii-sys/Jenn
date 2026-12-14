import { useEffect, useRef, useState } from "react";
import {
  Heart,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  X,
} from "lucide-react";
import avatar from "../diseños/perfil.jpg";
import galleryImageOne from "../fotos/1.jpg";
import galleryImageTwo from "../fotos/2.jpg";
import galleryImageThree from "../fotos/3.jpg";
import galleryImageFour from "../fotos/4.jpg";
import songMohMonsterMashup from "../diseños/music/N-Vitral - The MOH Monster Mashup.mp3";
import songSayMyName from "../diseños/music/N-Vitral - SAY MY NAME.mp3";
import Inicio from "./Inicio.jsx";

const profileQuote =
  "No soy perfecta y no necesito serlo. Soy una persona que aprende, crece, se equivoca y vuelve a intentarlo; y eso ya es motivo suficiente para sentirme orgullosa.";

const galleryPhotos = [
  { src: galleryImageOne, alt: "Retrato de Jenn con gafas", caption: "UN INSTANTE MÍO" },
  { src: galleryImageTwo, alt: "Retrato cercano de Jenn", caption: "DETALLES QUE AMO" },
  { src: galleryImageThree, alt: "Retrato de Jenn con luz suave", caption: "LUZ DE MI MUNDO" },
  { src: galleryImageFour, alt: "Retrato de Jenn sonriendo", caption: "RECUERDOS BONITOS" },
];

const playlist = [
  { title: "The MOH Monster Mashup", artist: "N-Vitral", src: songMohMonsterMashup },
  { title: "Say my name", artist: "N-Vitral", src: songSayMyName },
];

const sections = [
  { id: "perfil", label: "Perfil", icon: "profile" },
  { id: "galeria", label: "Galería", icon: "gallery" },
];

function Icon({ name, className = "" }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true,
  };

  if (name === "profile") {
    return (
      <svg {...common}>
        <circle cx="12" cy="8" r="3.25" />
        <path d="M5.5 19c.65-3.15 2.85-4.75 6.5-4.75s5.85 1.6 6.5 4.75" />
      </svg>
    );
  }

  if (name === "gallery") {
    return (
      <svg {...common}>
        <rect x="3.75" y="4.5" width="16.5" height="15" rx="2.25" />
        <circle cx="9" cy="9.5" r="1.5" />
        <path d="m5 17 4.7-4.6a1.1 1.1 0 0 1 1.55 0l2.05 2.05 1.55-1.55a1.1 1.1 0 0 1 1.55 0L20 15.5" />
      </svg>
    );
  }

}

function CountryFlag({ code }) {
  const common = {
    viewBox: "0 0 48 32",
    role: "img",
    "aria-label": `Bandera de ${code}`,
  };

  if (code === "AR") {
    return (
      <svg {...common} xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="32" rx="5" fill="#fff" />
        <path d="M5 0h38a5 5 0 0 1 5 5v5H0V5a5 5 0 0 1 5-5ZM0 22h48v5a5 5 0 0 1-5 5H5a5 5 0 0 1-5-5v-5Z" fill="#75AADB" />
        <circle cx="24" cy="16" r="4" fill="#F6C84A" />
        <path d="m24 12 .8 3.1 2.6-1.8-1.8 2.6 3.1.8-3.1.8 1.8 2.6-2.6-1.8L24 22l-.8-3.7-2.6 1.8 1.8-2.6-3.1-.8 3.1-.8-1.8-2.6 2.6 1.8L24 12Z" fill="#E7A92B" />
      </svg>
    );
  }

  if (code === "IT") {
    return (
      <svg {...common} xmlns="http://www.w3.org/2000/svg">
        <rect width="16" height="32" rx="5" fill="#009246" />
        <path d="M16 0h16v32H16z" fill="#fff" />
        <path d="M32 0h11a5 5 0 0 1 5 5v22a5 5 0 0 1-5 5H32z" fill="#CE2B37" />
      </svg>
    );
  }

  if (code === "ES") {
    return (
      <svg {...common} xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="32" rx="5" fill="#AA151B" />
        <path d="M0 9h48v14H0z" fill="#F1BF00" />
        <path d="M14 12h4v8h-4z" fill="#AA151B" />
        <circle cx="16" cy="14" r="1" fill="#F1BF00" />
      </svg>
    );
  }

  if (code === "SV") {
    return (
      <svg {...common} xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="32" rx="5" fill="#fff" />
        <path d="M0 0h48v10.67H0zM0 21.33h48V32H0z" fill="#0047AB" />
        <path d="M21 13h6v6h-6z" fill="#D7B56D" />
      </svg>
    );
  }

  if (code === "VE") {
    return (
      <svg {...common} xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="32" rx="5" fill="#CF142B" />
        <path d="M0 0h48v10.67H0z" fill="#F4C430" />
        <path d="M0 10.67h48v10.66H0z" fill="#0033A0" />
        <path d="m13 13.5 1.1 1.3 1.5-.3-1 1.2.8 1.4-1.5-.5-1.2 1 .1-1.5-1.3-.8 1.5-.3.5-1.5Zm6-1 .9 1.1 1.3-.2-.8 1 .7 1.2-1.3-.4-1 .8.1-1.3-1.1-.7 1.3-.3.4-1.2Zm6-.4.8 1 1.2-.2-.7.9.6 1.1-1.1-.4-.9.7.1-1.2-1-.6 1.2-.2.4-1.1Zm6 .4.8 1 1.2-.2-.7.9.6 1.1-1.1-.4-.9.7.1-1.2-1-.6 1.2-.2.4-1.1Zm5 1 .8 1 1.2-.2-.7.9.6 1.1-1.1-.4-.9.7.1-1.2-1-.6 1.2-.2.4-1.1Z" fill="#fff" />
      </svg>
    );
  }

  if (code === "PA") {
    return (
      <svg {...common} xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="32" rx="5" fill="#fff" />
        <path d="M24 0h19a5 5 0 0 1 5 5v11H24z" fill="#D21034" />
        <path d="M0 16h24v16H5a5 5 0 0 1-5-5z" fill="#005293" />
        <path d="m12 4 .9 2.7 2.9.1-2.3 1.7.9 2.8-2.4-1.7-2.4 1.7.9-2.8-2.3-1.7 2.9-.1L12 4Zm24 12 .9 2.7 2.9.1-2.3 1.7.9 2.8-2.4-1.7-2.4 1.7.9-2.8-2.3-1.7 2.9-.1L36 16Z" fill="#005293" />
      </svg>
    );
  }

  if (code === "PR") {
    return (
      <svg {...common} xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="32" rx="5" fill="#ED0000" />
        <path d="M0 6.4h48v6.4H0zm0 12.8h48v6.4H0z" fill="#fff" />
        <path d="M0 0v32l24-16z" fill="#0050A4" />
        <path d="m8 11.2 1.1 3.4h3.6l-2.9 2.1 1.1 3.4L8 18l-2.9 2.1 1.1-3.4-2.9-2.1h3.6L8 11.2Z" fill="#fff" />
      </svg>
    );
  }

  if (code === "CL") {
    return (
      <svg {...common} xmlns="http://www.w3.org/2000/svg">
        <rect width="48" height="32" rx="5" fill="#D52B1E" />
        <path d="M0 0h48v16H0z" fill="#fff" />
        <path d="M0 0h18v16H0z" fill="#0039A6" />
        <path d="m9 3 1.2 3.6 3.8.1-3 2.2 1.1 3.6L9 10.3l-3.1 2.2L7 8.9 4 6.7l3.8-.1L9 3Z" fill="#fff" />
      </svg>
    );
  }

  if (code === "MX") {
    return (
      <svg {...common} xmlns="http://www.w3.org/2000/svg">
        <rect width="16" height="32" rx="5" fill="#006847" />
        <path d="M16 0h16v32H16z" fill="#fff" />
        <path d="M32 0h11a5 5 0 0 1 5 5v22a5 5 0 0 1-5 5H32z" fill="#CE1126" />
        <circle cx="24" cy="17" r="3" fill="#9C7A36" />
      </svg>
    );
  }

  if (code === "BR") {
    return (
    <svg {...common} xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="32" rx="5" fill="#009739" />
      <path d="m24 5 17 11-17 11L7 16 24 5Z" fill="#FFDF00" />
      <circle cx="24" cy="16" r="6.5" fill="#002776" />
      <path d="M18 14.5c4.5-1.1 8.5-.5 12 1.6" stroke="#fff" strokeWidth="1.2" fill="none" />
    </svg>
    );
  }

  return null;
}

function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [activeSection, setActiveSection] = useState("perfil");
  const [visibleQuoteLength, setVisibleQuoteLength] = useState(0);
  const [isMusicOpen, setIsMusicOpen] = useState(false);
  const [peelBurst, setPeelBurst] = useState(0);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [favoriteTracks, setFavoriteTracks] = useState(() => new Set());
  const [playbackMessage, setPlaybackMessage] = useState("");
  const audioRef = useRef(null);
  const peelBurstTimerRef = useRef(null);
  const shouldAutoplayRef = useRef(true);
  const musicInputTypeRef = useRef("mouse");
  const currentTrack = playlist[currentTrackIndex];

  useEffect(() => () => clearTimeout(peelBurstTimerRef.current), []);

  useEffect(() => {
    const blockContextMenu = (event) => event.preventDefault();
    const blockCopy = (event) => event.preventDefault();
    const blockDrag = (event) => event.preventDefault();
    const blockInspectionShortcuts = (event) => {
      const key = event.key.toLowerCase();
      const modifier = event.ctrlKey || event.metaKey;
      const blockedShortcut = event.key === "F12"
        || (modifier && ["u", "s"].includes(key))
        || (modifier && event.shiftKey && ["i", "j", "c"].includes(key));

      if (blockedShortcut) {
        event.preventDefault();
      }
    };

    document.addEventListener("contextmenu", blockContextMenu);
    document.addEventListener("copy", blockCopy);
    document.addEventListener("cut", blockCopy);
    document.addEventListener("dragstart", blockDrag);
    document.addEventListener("keydown", blockInspectionShortcuts);

    return () => {
      document.removeEventListener("contextmenu", blockContextMenu);
      document.removeEventListener("copy", blockCopy);
      document.removeEventListener("cut", blockCopy);
      document.removeEventListener("dragstart", blockDrag);
      document.removeEventListener("keydown", blockInspectionShortcuts);
    };
  }, []);

  const triggerPeelBurst = () => {
    clearTimeout(peelBurstTimerRef.current);
    setPeelBurst((burst) => burst + 1);
    peelBurstTimerRef.current = setTimeout(() => setPeelBurst(0), 720);
  };

  const changeTrack = (direction) => {
    shouldAutoplayRef.current = isPlaying;
    setPlaybackMessage("");
    setCurrentTrackIndex((index) => (
      index + direction + playlist.length
    ) % playlist.length);
  };

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    if (audio.paused) {
      shouldAutoplayRef.current = true;
      audio.play().then(
        () => setPlaybackMessage(""),
        (error) => {
          if (error.name === "NotAllowedError") {
            setPlaybackMessage("TOCA ▶ PARA ESCUCHAR");
          } else if (error.name !== "AbortError") {
            setPlaybackMessage("NO SE PUDO CARGAR LA CANCIÓN");
          }
        },
      );
      return;
    }

    shouldAutoplayRef.current = false;
    audio.pause();
  };

  const toggleFavorite = () => {
    setFavoriteTracks((favorites) => {
      const nextFavorites = new Set(favorites);
      if (nextFavorites.has(currentTrackIndex)) {
        nextFavorites.delete(currentTrackIndex);
      } else {
        nextFavorites.add(currentTrackIndex);
      }
      return nextFavorites;
    });
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !shouldAutoplayRef.current) {
      return undefined;
    }

    let isCancelled = false;
    audio.play().then(
      () => {
        if (!isCancelled) {
          setPlaybackMessage("");
        }
      },
      (error) => {
        if (isCancelled) {
          return;
        }
        if (error.name === "NotAllowedError") {
          shouldAutoplayRef.current = false;
          setPlaybackMessage("TOCA ▶ PARA ESCUCHAR");
        } else if (error.name !== "AbortError") {
          setPlaybackMessage("NO SE PUDO CARGAR LA CANCIÓN");
        }
      },
    );

    return () => {
      isCancelled = true;
    };
  }, [currentTrackIndex]);

  useEffect(() => {
    if (activeSection !== "perfil") {
      return undefined;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleQuoteLength(profileQuote.length);
      return undefined;
    }

    setVisibleQuoteLength(0);
    const typingInterval = window.setInterval(() => {
      setVisibleQuoteLength((length) => {
        if (length >= profileQuote.length) {
          window.clearInterval(typingInterval);
          return length;
        }

        return length + 1;
      });
    }, 32);

    return () => window.clearInterval(typingInterval);
  }, [activeSection]);

  if (!hasEntered) {
    return <Inicio onEnter={() => setHasEntered(true)} />;
  }

  return (
    <main className="page profile-page">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <section className="space" aria-label="Xatspace de Jenn">
        <header className="topbar">
          <a
            className="brand-mark"
            href="#inicio"
            aria-label="Ir al inicio"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo(0, 0);
              setHasEntered(false);
            }}
          >
            <span className="brand-dot" />
            <span>INICIO</span>
          </a>
          <span className="topbar-note">UN PEQUEÑO UNIVERSO</span>
        </header>

        <div className="profile-layout">
          <aside className="portrait-column" aria-label="Foto de perfil">
            <div className="portrait-wrap">
              <div className="portrait-halo" />
              <img className="portrait" src={avatar} alt="Retrato de Jenn" />
              <span className="portrait-sparkle sparkle-top" aria-hidden="true">
                ✦
              </span>
              <span className="portrait-sparkle sparkle-bottom" aria-hidden="true">
                ✧
              </span>
            </div>

            <h1 className="profile-name">Jenn</h1>
            <p className="portrait-id">ID: 1540383785</p>
          </aside>

          <div className="vertical-divider" aria-hidden="true" />

          <div className="profile-content">
            <nav className="section-nav" aria-label="Apartados del perfil">
              {sections.map((section) => (
                <button
                  key={section.id}
                  className={`nav-button${activeSection === section.id ? " is-active" : ""}`}
                  type="button"
                  aria-current={activeSection === section.id ? "page" : undefined}
                  onClick={() => setActiveSection(section.id)}
                >
                  <Icon name={section.icon} className="nav-icon" />
                  <span>{section.label}</span>
                </button>
              ))}
            </nav>

            {activeSection === "perfil" ? (
              <div className="section-panel" key="perfil">
                <p className="eyebrow profile-eyebrow">
                  <span /> UN POCO SOBRE MÍ <span />
                </p>

                <div className="profile-details">
                  <article className="detail-card">
                    <span className="detail-icon flag-icon" aria-hidden="true">
                      <svg viewBox="0 0 48 32" xmlns="http://www.w3.org/2000/svg">
                        <rect width="48" height="32" rx="5" fill="#AA151B" />
                        <path d="M0 8h48v16H0z" fill="#F1BF00" />
                        <path d="M13 11h5v10h-5z" fill="#AA151B" />
                        <path d="M12 12h7v8h-7z" fill="none" stroke="#AA151B" strokeWidth="1.2" />
                        <circle cx="15.5" cy="14" r="1" fill="#F1BF00" />
                        <path d="M13 20h5" stroke="#AA151B" strokeWidth="1.2" />
                      </svg>
                    </span>
                    <span className="detail-copy">
                      <span className="detail-label">PAÍS</span>
                      <span className="detail-value">España</span>
                    </span>
                  </article>

                  <article className="detail-card">
                    <span className="detail-icon zodiac-icon" aria-hidden="true">
                      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M13 35 35 13m-13 0h13v13M14 23l11 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="detail-copy">
                      <span className="detail-label">SIGNO</span>
                      <span className="detail-value">Sagitario</span>
                    </span>
                  </article>
                </div>

                <blockquote className="profile-quote" aria-label={profileQuote}>
                  <span className="quote-mark" aria-hidden="true">“</span>
                  <p aria-hidden="true">
                    {profileQuote.slice(0, visibleQuoteLength)}
                    {visibleQuoteLength < profileQuote.length && (
                      <span className="typing-cursor" />
                    )}
                  </p>
                  <span className="quote-rule" aria-hidden="true" />
                </blockquote>

              </div>
            ) : activeSection === "galeria" ? (
              <div className="section-panel gallery-panel" key="galeria">
                <p className="eyebrow">
                  <span /> MI COLECCIÓN DE FOTOS <span />
                </p>
                <div className="gallery-stage" aria-label="Galería animada de fotos">
                  {galleryPhotos.map((photo, index) => (
                    <figure
                      className="gallery-card"
                      key={photo.src}
                      style={{ "--card-index": index }}
                    >
                      <div className="photo-frame">
                        <img src={photo.src} alt={photo.alt} />
                        <span className="photo-glint" aria-hidden="true" />
                      </div>
                      <figcaption>
                        <span className="caption-star" aria-hidden="true">✦</span>
                        {photo.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
                <p className="gallery-note">PEQUEÑOS MOMENTOS, GRANDES RECUERDOS</p>
              </div>
            ) : (
              <div className="section-panel empty-panel" key={activeSection}>
                <p className="eyebrow"><span /> MI PEQUEÑO UNIVERSO</p>
                <h1>Galería</h1>
                <p className="intro-copy">
                  Este espacio está preparado para agregar mis fotos favoritas.
                </p>
                <div className="coming-soon">
                  <span className="coming-soon-star" aria-hidden="true">✦</span>
                  <span>PRÓXIMAMENTE</span>
                </div>
              </div>
            )}

            <footer className="content-footer">
              <span>BY: FABRICIO DESIGN</span>
              <span className="footer-line" />
              <span aria-hidden="true">♥</span>
            </footer>
          </div>
        </div>
      </section>

      <div
        className={`music-peel${isMusicOpen ? " is-open" : ""}`}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") {
            setIsMusicOpen(false);
          }
        }}
        onFocusCapture={(event) => {
          if (
            event.target.classList.contains("music-peel-sheet")
            && musicInputTypeRef.current === "touch"
          ) {
            return;
          }
          setIsMusicOpen(true);
        }}
      >
        <svg className="music-peel-defs" aria-hidden="true" focusable="false">
          <defs>
            <clipPath id="music-peel-clip" clipPathUnits="objectBoundingBox">
              <path d="M 0 0 C 0.045 0.22 0.085 0.38 0.23 0.49 C 0.43 0.63 0.7 0.69 0.87 1 L 1 1 L 0 1 Z" />
            </clipPath>
          </defs>
        </svg>
        <section
          className="music-player"
          aria-label="Mini reproductor"
          aria-hidden={!isMusicOpen}
          inert={!isMusicOpen}
        >
          <div className="music-player-glow" aria-hidden="true" />
          <div className="music-player-heading">
            <Music2 size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>PLAYLIST</span>
            <button
              className="music-close"
              type="button"
              aria-label="Cerrar reproductor"
              onClick={() => setIsMusicOpen(false)}
            >
              <X size={15} strokeWidth={1.7} />
            </button>
          </div>

          <div className="music-player-controls" aria-label="Controles de música">
            <button
              type="button"
              aria-label="Canción anterior"
              onClick={() => changeTrack(-1)}
            >
              <SkipBack size={17} strokeWidth={1.6} />
            </button>
            <button
              className={`music-favorite${favoriteTracks.has(currentTrackIndex) ? " is-favorite" : ""}`}
              type="button"
              aria-label={favoriteTracks.has(currentTrackIndex) ? "Quitar de favoritos" : "Marcar como favorita"}
              aria-pressed={favoriteTracks.has(currentTrackIndex)}
              onClick={toggleFavorite}
            >
              <Heart size={17} strokeWidth={1.6} fill={favoriteTracks.has(currentTrackIndex) ? "currentColor" : "none"} />
            </button>
            <button
              className="music-play"
              type="button"
              aria-label={isPlaying ? "Pausar música" : "Reproducir música"}
              onClick={togglePlayback}
            >
              {isPlaying
                ? <Pause size={17} fill="currentColor" strokeWidth={1.5} />
                : <Play size={17} fill="currentColor" strokeWidth={1.5} />}
            </button>
            <button
              type="button"
              aria-label="Siguiente canción"
              onClick={() => changeTrack(1)}
            >
              <SkipForward size={17} strokeWidth={1.6} />
            </button>
          </div>

          <div className="music-current-track" aria-live="polite">
            <span className={`music-status-dot${isPlaying ? " is-playing" : ""}`} aria-hidden="true" />
            <span className="music-track-copy">
              <span className="music-track-title">{currentTrack.title}</span>
              <span className="music-track-artist">{currentTrack.artist}</span>
            </span>
          </div>
          <p className="music-playback-status" aria-live="polite">
            {playbackMessage || (isPlaying ? "REPRODUCIENDO" : "LISTA PARA SONAR")}
          </p>
        </section>

        <button
          className="music-peel-sheet"
          type="button"
          aria-label={isMusicOpen ? "Cerrar reproductor de música" : "Abrir reproductor de música"}
          aria-expanded={isMusicOpen}
          onPointerDown={(event) => {
            musicInputTypeRef.current = event.pointerType;
          }}
          onClick={(event) => {
            triggerPeelBurst();
            if (event.detail === 0 || musicInputTypeRef.current === "touch") {
              setIsMusicOpen((open) => !open);
              return;
            }
            setIsMusicOpen(true);
          }}
        >
          <svg
            className="music-peel-art"
            viewBox="0 0 150 104"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M 0 2 C 7 22 13 38 34 50 C 55 62 91 70 130 102"
              fill="none"
              stroke="rgb(255 255 255 / 78%)"
              strokeWidth="1.5"
            />
            <path
              d="M 2 9 C 10 28 17 42 37 53 C 59 65 92 73 127 100"
              fill="none"
              stroke="rgb(220 220 220 / 32%)"
              strokeWidth="1"
            />
            <path
              d="M 5 18 C 13 35 22 46 41 57 C 63 69 96 78 121 99"
              fill="none"
              stroke="rgb(190 190 190 / 42%)"
              strokeWidth="0.7"
            />
          </svg>
          <span className="music-peel-star music-peel-star-one" aria-hidden="true">✦</span>
          <span className="music-peel-star music-peel-star-two" aria-hidden="true">✧</span>
          <span className="music-peel-star music-peel-star-three" aria-hidden="true">✧</span>
          <span className="music-peel-star music-peel-star-four" aria-hidden="true">·</span>
          <span className="music-peel-heart music-peel-heart-one" aria-hidden="true">♥</span>
          {peelBurst > 0 && (
            <span key={peelBurst} className="music-peel-burst" aria-hidden="true">
              <span>✦</span>
              <span>✧</span>
              <span>♥</span>
              <span>✧</span>
              <span>✦</span>
              <span>·</span>
              <span>♥</span>
              <span>✧</span>
            </span>
          )}
          <span className="music-peel-hint">
            <Heart size={10} fill="currentColor" strokeWidth={1.2} aria-hidden="true" />
            <span>PLAYLIST</span>
          </span>
        </button>

        <audio
          ref={audioRef}
          className="music-audio"
          src={currentTrack.src}
          autoPlay
          preload="auto"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => {
            shouldAutoplayRef.current = true;
            setCurrentTrackIndex((index) => (index + 1) % playlist.length);
          }}
          onError={() => setPlaybackMessage("NO SE PUDO CARGAR LA CANCIÓN")}
        />
      </div>
    </main>
  );
}

export default App;
