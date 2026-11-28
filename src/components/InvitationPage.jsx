import React, { useEffect, useRef, useState } from 'react';
import {
  CalendarPlus,
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Heart,
  MapPin,
  Sparkles,
} from 'lucide-react';
import couplePortrait from '../assets/couple-portrait.jpg';
import { downloadIcsFile, getGoogleCalendarUrl } from '../utils/calendar';
import '../styles/invitation.css';

// Wedding date target: Sunday, February 14, 2027
const WEDDING_DATE = new Date('2027-02-14T10:30:00+05:30').getTime();

// Exact Itinerary Steps (Alternating Left & Right like the reference image)
const ITINERARY_STEPS = [
  {
    time: '10:30',
    title: 'CEREMONIA',
    subtitle: 'Muhurtham Vows',
    side: 'right',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="step-svg-icon">
        {/* Mandapam / Altar Arch Icon */}
        <path d="M8 32 L8 16 L20 8 L32 16 L32 32" stroke="#581B26" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 32 L36 32" stroke="#581B26" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M14 32 L14 20 L26 20 L26 32" stroke="#581B26" strokeWidth="1.6" />
        <circle cx="20" cy="14" r="2" fill="#581B26" />
      </svg>
    ),
  },
  {
    time: '13:00',
    title: 'RECEPCIÓN',
    subtitle: 'Welcome & Feasts',
    side: 'left',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="step-svg-icon">
        {/* Welcome Floral Arch / Gate Icon */}
        <path d="M8 32 C8 18, 14 12, 20 12 C26 12, 32 18, 32 32" stroke="#581B26" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M6 32 L34 32" stroke="#581B26" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="20" cy="8" r="2" fill="#581B26" />
        <path d="M12 20 C16 18, 24 18, 28 20" stroke="#581B26" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    time: '14:30',
    title: 'BRINDIS',
    subtitle: 'Champagne Toasts',
    side: 'right',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="step-svg-icon">
        {/* Toasting Glasses Icon */}
        <path d="M14 10 L19 20 L19 28 M16 28 L22 28" stroke="#581B26" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M26 10 L21 20 L21 28 M18 28 L24 28" stroke="#581B26" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="20" cy="14" r="1.5" fill="#581B26" />
      </svg>
    ),
  },
  {
    time: '15:30',
    title: 'BANQUETE',
    subtitle: 'Royal Sadya Feast',
    side: 'left',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="step-svg-icon">
        {/* Dining Banquet Plate & Cloche */}
        <path d="M8 26 C8 26, 12 16, 20 16 C28 16, 32 26, 32 26" stroke="#581B26" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M6 26 L34 26" stroke="#581B26" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="20" cy="13" r="2" fill="#581B26" />
      </svg>
    ),
  },
  {
    time: '18:30',
    title: 'EL VALS',
    subtitle: 'First Couple Dance',
    side: 'right',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="step-svg-icon">
        {/* Dancing Couple Silhouette Icon */}
        <circle cx="16" cy="12" r="2.5" fill="#581B26" />
        <circle cx="24" cy="10" r="2.5" fill="#581B26" />
        <path d="M16 15 C13 22, 10 32, 10 32 L22 32 C22 28, 20 22, 16 15 Z" fill="#581B26" />
        <path d="M24 13 L24 32" stroke="#581B26" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    time: '21:00',
    title: 'HORA LOCA',
    subtitle: 'Sangeet & DJ Night',
    side: 'left',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="step-svg-icon">
        {/* Musical Celebration Mask / Disc Icon */}
        <circle cx="20" cy="20" r="10" stroke="#581B26" strokeWidth="1.8" />
        <circle cx="20" cy="20" r="3" fill="#581B26" />
        <path d="M28 14 L32 10 M32 10 L34 14" stroke="#581B26" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    time: '23:30',
    title: 'FIN',
    subtitle: 'Warm Send-Off',
    side: 'right',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="step-svg-icon">
        {/* Clock Fin Icon */}
        <circle cx="20" cy="20" r="11" stroke="#581B26" strokeWidth="1.8" />
        <path d="M20 14 L20 20 L24 22" stroke="#581B26" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
];

function padTwo(num) {
  return String(Math.max(0, num)).padStart(2, '0');
}

function getTimeRemaining() {
  const diff = Math.max(0, WEDDING_DATE - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

// Watercolor Botanical Garland Header & Divider
function BotanicalGarland({ className = '' }) {
  return (
    <svg viewBox="0 0 400 70" fill="none" className={`botanical-garland-svg ${className}`} aria-hidden="true">
      {/* Central rose and olive sprigs */}
      <path d="M80 35 C140 20, 260 20, 320 35" stroke="#7E8B73" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M120 38 C170 30, 230 30, 280 38" stroke="#A85764" strokeWidth="0.9" strokeLinecap="round" />
      {/* Leaves */}
      {[
        { x: 100, y: 32, r: -30, c: '#8D9B82' },
        { x: 130, y: 26, r: 25, c: '#7A886F' },
        { x: 160, y: 22, r: -20, c: '#8D9B82' },
        { x: 240, y: 22, r: 20, c: '#8D9B82' },
        { x: 270, y: 26, r: -25, c: '#7A886F' },
        { x: 300, y: 32, r: 30, c: '#8D9B82' },
      ].map((l, i) => (
        <ellipse key={i} cx={l.x} cy={l.y} rx="9" ry="4" fill={l.c} transform={`rotate(${l.r} ${l.x} ${l.y})`} opacity="0.8" />
      ))}
      {/* Soft watercolor flowers */}
      <circle cx="200" cy="28" r="8" fill="#872E40" opacity="0.85" />
      <circle cx="200" cy="28" r="4" fill="#C56D7C" opacity="0.9" />
      <circle cx="175" cy="30" r="6" fill="#C5A059" opacity="0.8" />
      <circle cx="225" cy="30" r="6" fill="#C5A059" opacity="0.8" />
      <circle cx="150" cy="34" r="5" fill="#9C3A4D" opacity="0.75" />
      <circle cx="250" cy="34" r="5" fill="#9C3A4D" opacity="0.75" />
    </svg>
  );
}

export function InvitationPage({ onReplayEnvelope }) {
  const [countdown, setCountdown] = useState(getTimeRemaining);
  const [addressCopied, setAddressCopied] = useState(false);

  // RSVP Form State
  const [fullName, setFullName] = useState('');
  const [attending, setAttending] = useState('yes');
  const [guestsCount, setGuestsCount] = useState('2');
  const [dietary, setDietary] = useState('Vegetarian');
  const [blessingNote, setBlessingNote] = useState('');
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getTimeRemaining());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText('Taj West End, 25 Race Course Road, Bengaluru, Karnataka 560001');
      setAddressCopied(true);
      window.setTimeout(() => setAddressCopied(false), 2400);
    } catch {
      setAddressCopied(false);
    }
  };

  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim()) return;
    setRsvpSubmitted(true);
  };

  return (
    <main className="editorial-invite-container">
      {/* ====================================================================
          1. TOP BURGUNDY / WINE HEADER (Exact design like reference image)
          ==================================================================== */}
      <header className="wine-hero-header">
        <div className="wine-header-content">
          <p className="wine-sacred-om">॥ श्री गणेशाय नमः ॥</p>

          {/* Month & Date Badge */}
          <div className="wine-date-badge">
            <span className="badge-month">FEBRERO</span>
            <div className="badge-day-row">
              <span className="badge-day-text">DOMINGO</span>
              <span className="badge-day-number font-serif">14</span>
              <span className="badge-year-text">2027</span>
            </div>
          </div>

          <h1 className="wine-couple-title font-serif">
            Veena <em>&amp;</em> Gopal
          </h1>

          <div className="wine-divider-line" />

          {/* FALTAN / Live Countdown */}
          <div className="wine-countdown-wrap">
            <span className="faltan-label">FALTAN</span>
            <div className="wine-countdown-numbers font-serif">
              <span className="countdown-digit">{padTwo(countdown.days)}</span>
              <span className="countdown-colon">:</span>
              <span className="countdown-digit">{padTwo(countdown.hours)}</span>
              <span className="countdown-colon">:</span>
              <span className="countdown-digit">{padTwo(countdown.minutes)}</span>
              <span className="countdown-colon">:</span>
              <span className="countdown-digit">{padTwo(countdown.seconds)}</span>
            </div>
            <div className="wine-countdown-labels">
              <span>Días</span>
              <span>Horas</span>
              <span>Min</span>
              <span>Seg</span>
            </div>
          </div>
        </div>
      </header>

      {/* ====================================================================
          2. CREAM BODY SECTION (Exact botanical frame, photo, reception)
          ==================================================================== */}
      <section className="cream-body-content">
        {/* Top Watercolor Floral Garland */}
        <div className="garland-wrap">
          <BotanicalGarland />
        </div>

        {/* Framed Couple Portrait (Centered, exactly like reference) */}
        <div className="editorial-portrait-frame">
          <img
            src={couplePortrait}
            alt="Veena and Gopal smiling together"
            className="editorial-couple-photo"
          />
        </div>

        {/* Welcome Quote */}
        <div className="editorial-welcome-quote">
          <p className="font-serif quote-text">
            &ldquo;Dos corazones, un comienzo silencioso y una promesa para siempre.&rdquo;
          </p>
          <p className="quote-sub">
            Acompañados de nuestras familias, tenemos el honor de invitarte a celebrar nuestra boda.
          </p>
        </div>

        {/* ====================================================================
            3. FEATURED EVENT CARD (17:00 hrs. RECEPCIÓN / SALÓN VENDIMIA)
            ==================================================================== */}
        <div className="featured-reception-card">
          <div className="reception-glasses-icon">
            <svg viewBox="0 0 36 36" fill="none" className="toast-svg">
              <path d="M12 8 L17 19 L17 28 M14 28 L20 28" stroke="#581B26" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M24 8 L19 19 L19 28 M16 28 L22 28" stroke="#581B26" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="18" cy="12" r="1.5" fill="#581B26" />
            </svg>
          </div>

          <span className="reception-time font-serif">10:30 hrs.</span>
          <h2 className="reception-title font-serif">MUHURTHAM &amp; RECEPCIÓN</h2>
          <p className="reception-venue">THE HERITAGE LAWN &bull; TAJ WEST END</p>
          <p className="reception-city font-serif">Bengaluru, Karnataka</p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Taj+West+End+Bengaluru"
            target="_blank"
            rel="noopener noreferrer"
            className="wine-pill-btn"
          >
            Ver ubicación
          </a>
        </div>

        <div className="editorial-section-divider">
          <span className="divider-diamond">✦</span>
        </div>

        {/* ====================================================================
            4. ITINERARIO DE ACTIVIDADES (Vertical Alternating Steps)
            ==================================================================== */}
        <div className="itinerary-section">
          <h3 className="itinerary-main-heading font-serif">ITINERARIO DE ACTIVIDADES</h3>

          <div className="vertical-timeline-tree">
            {/* Center Vertical Axis */}
            <div className="timeline-center-axis" />

            {ITINERARY_STEPS.map((step, idx) => (
              <div
                key={idx}
                className={`timeline-branch-row ${step.side === 'left' ? 'branch-left' : 'branch-right'}`}
              >
                {/* Node on center line */}
                <div className="timeline-center-node" />

                {/* Content Box */}
                <div className="branch-content-box">
                  <div className="branch-icon-wrap">{step.icon}</div>
                  <div className="branch-text-wrap">
                    <span className="branch-time font-serif">{step.time}</span>
                    <strong className="branch-title font-serif">{step.title}</strong>
                    <span className="branch-subtitle">{step.subtitle}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="editorial-section-divider">
          <span className="divider-diamond">✦</span>
        </div>

        {/* ====================================================================
            5. CÓDIGO DE VESTIMENTA (Formal / Attire Card)
            ==================================================================== */}
        <div className="dresscode-section">
          <h3 className="dresscode-heading font-serif">CÓDIGO DE VESTIMENTA</h3>
          <p className="dresscode-style font-serif">Formal &bull; Pastels &amp; Traditional Silks</p>

          {/* Minimalist Couple Silhouette Illustration */}
          <div className="dresscode-illustration">
            <svg viewBox="0 0 100 120" fill="none" className="attire-couple-svg">
              {/* Groom in tuxedo */}
              <g transform="translate(18, 10)">
                <circle cx="16" cy="14" r="8" fill="#2B161B" />
                <path d="M6 30 L26 30 L24 95 L8 95 Z" fill="#2B161B" />
                <polygon points="16,30 13,50 19,50" fill="#FFFFFF" />
                <polygon points="16,34 14,37 18,37" fill="#872E40" />
              </g>
              {/* Bride in elegant gown */}
              <g transform="translate(48, 10)">
                <circle cx="18" cy="14" r="8" fill="#2B161B" />
                <path d="M12 28 C12 28, 8 50, 0 95 L36 95 C28 50, 24 28, 24 28 Z" fill="#2B161B" />
                <circle cx="18" cy="28" r="3" fill="#C5A059" />
              </g>
            </svg>
          </div>

          <p className="dresscode-note font-serif">
            Con mucho cariño, les pedimos tonos pasteles, marfil y elegancia tradicional.
          </p>
        </div>

        {/* Bottom Garland */}
        <div className="garland-wrap" style={{ marginTop: '2.5rem' }}>
          <BotanicalGarland />
        </div>

        {/* ====================================================================
            6. RSVP CONFIRMATION FORM
            ==================================================================== */}
        <div className="editorial-rsvp-box">
          <span className="rsvp-badge">CONFIRMACIÓN</span>
          <h3 className="rsvp-title font-serif">R. S. V. P.</h3>
          <p className="rsvp-subtitle font-serif">Favor de confirmar antes del 15 de Enero de 2027</p>

          {!rsvpSubmitted ? (
            <form className="editorial-rsvp-form" onSubmit={handleRsvpSubmit}>
              <input
                type="text"
                required
                placeholder="Nombre completo"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="editorial-input"
              />

              <div className="editorial-toggle-group">
                <button
                  type="button"
                  className={`editorial-toggle-btn ${attending === 'yes' ? 'is-active' : ''}`}
                  onClick={() => setAttending('yes')}
                >
                  Sí, asistiré
                </button>
                <button
                  type="button"
                  className={`editorial-toggle-btn ${attending === 'no' ? 'is-active' : ''}`}
                  onClick={() => setAttending('no')}
                >
                  No podré asistir
                </button>
              </div>

              {attending === 'yes' && (
                <div className="editorial-form-row">
                  <select
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(e.target.value)}
                    className="editorial-select"
                  >
                    <option value="1">1 Invitado</option>
                    <option value="2">2 Invitados</option>
                    <option value="3">3 Invitados</option>
                    <option value="4">4 Invitados</option>
                  </select>

                  <select
                    value={dietary}
                    onChange={(e) => setDietary(e.target.value)}
                    className="editorial-select"
                  >
                    <option value="Vegetarian">Menú Vegetariano</option>
                    <option value="Jain">Menú Jain</option>
                    <option value="Traditional">Menú Tradicional</option>
                  </select>
                </div>
              )}

              <textarea
                placeholder="Mensaje o bendición para los novios..."
                value={blessingNote}
                onChange={(e) => setBlessingNote(e.target.value)}
                className="editorial-textarea"
              />

              <button type="submit" className="wine-submit-btn">
                Confirmar Asistencia
              </button>
            </form>
          ) : (
            <div className="rsvp-success-message">
              <p className="font-serif success-title">¡Muchas Gracias, {fullName}!</p>
              <p className="success-body">
                {attending === 'yes'
                  ? `Hemos registrado con mucha alegría tu asistencia (${guestsCount} invitados, ${dietary}).`
                  : 'Agradecemos de corazón tus cálidos deseos y bendiciones.'}
              </p>
              <button
                type="button"
                className="wine-outline-btn"
                onClick={() => setRsvpSubmitted(false)}
              >
                Modificar respuesta
              </button>
            </div>
          )}
        </div>

        {/* Footer Monogram & Replay Button */}
        <footer className="editorial-footer">
          <div className="editorial-monogram font-serif">
            <span>V</span> &amp; <span>G</span>
          </div>
          <p className="footer-date font-serif">14 de Febrero de 2027 &bull; Bengaluru</p>
          <div className="footer-actions">
            <button type="button" className="wine-outline-btn" onClick={onReplayEnvelope}>
              Ver sobre digital nuevamente
            </button>
          </div>
        </footer>
      </section>
    </main>
  );
}
