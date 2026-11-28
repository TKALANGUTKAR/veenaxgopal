import React, { useEffect, useState } from 'react';
import {
  CalendarPlus,
  Check,
  Clock,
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

// Exact Itinerary Milestones
const ITINERARY_STEPS = [
  {
    time: '10:30',
    title: 'CEREMONIA',
    subtitle: 'Muhurtham Vows',
    side: 'right',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="step-svg-icon">
        <path d="M8 32 L8 16 L20 8 L32 16 L32 32" stroke="#801B20" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 32 L36 32" stroke="#801B20" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M14 32 L14 20 L26 20 L26 32" stroke="#801B20" strokeWidth="1.6" />
        <circle cx="20" cy="14" r="2" fill="#801B20" />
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
        <path d="M8 32 C8 18, 14 12, 20 12 C26 12, 32 18, 32 32" stroke="#801B20" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M6 32 L34 32" stroke="#801B20" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="20" cy="8" r="2" fill="#801B20" />
        <path d="M12 20 C16 18, 24 18, 28 20" stroke="#801B20" strokeWidth="1.2" strokeLinecap="round" />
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
        <path d="M14 10 L19 20 L19 28 M16 28 L22 28" stroke="#801B20" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M26 10 L21 20 L21 28 M18 28 L24 28" stroke="#801B20" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="20" cy="14" r="1.5" fill="#801B20" />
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
        <path d="M8 26 C8 26, 12 16, 20 16 C28 16, 32 26, 32 26" stroke="#801B20" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M6 26 L34 26" stroke="#801B20" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="20" cy="13" r="2" fill="#801B20" />
      </svg>
    ),
  },
  {
    time: '18:30',
    title: 'FIESTA',
    subtitle: 'Music & Celebration',
    side: 'right',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="step-svg-icon">
        <path d="M16 28 C16 28, 12 18, 20 12 C28 18, 24 28, 24 28" stroke="#801B20" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M12 32 L28 32" stroke="#801B20" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M20 12 L20 6" stroke="#801B20" strokeWidth="1.6" />
        <circle cx="20" cy="6" r="2" fill="#801B20" />
        <path d="M10 18 L6 16 M30 18 L34 16" stroke="#801B20" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    time: '22:00',
    title: 'FIN',
    subtitle: 'Farewell Blessing',
    side: 'left',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="step-svg-icon">
        <circle cx="20" cy="20" r="12" stroke="#801B20" strokeWidth="1.8" />
        <path d="M20 13 L20 20 L24 24" stroke="#801B20" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
];

function getTimeRemaining() {
  const total = Math.max(0, WEDDING_DATE - Date.now());
  const seconds = Math.floor((total / 1000) % 60);
  const minutes = Math.floor((total / 1000 / 60) % 60);
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const days = Math.floor(total / (1000 * 60 * 60 * 24));
  return { total, days, hours, minutes, seconds };
}

function padTwo(num) {
  return String(num).padStart(2, '0');
}

/**
 * Botanical Watercolor Flower & Leaf Illustration (White flowers, Sage Green leaves)
 */
export function BotanicalWatercolorGarland() {
  return (
    <svg viewBox="0 0 400 70" fill="none" className="botanical-watercolor-svg" aria-hidden="true">
      {/* Delicate sage green vines */}
      <path
        d="M20 38 Q100 20, 200 35 T380 32"
        stroke="#899477"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      />
      <path
        d="M50 36 Q130 46, 210 32 T350 38"
        stroke="#A2AD91"
        strokeWidth="1.1"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />

      {/* Sage green botanical leaves */}
      {[
        { x: 60, y: 32, r: -35, s: 1.1 },
        { x: 90, y: 24, r: 25, s: 0.9 },
        { x: 120, y: 36, r: -40, s: 1.0 },
        { x: 155, y: 22, r: 20, s: 1.15 },
        { x: 245, y: 22, r: -20, s: 1.15 },
        { x: 280, y: 36, r: 40, s: 1.0 },
        { x: 310, y: 24, r: -25, s: 0.9 },
        { x: 340, y: 32, r: 35, s: 1.1 },
      ].map((leaf, i) => (
        <g key={i} transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.r}) scale(${leaf.s})`}>
          <path
            d="M0 0 C6 -8, 16 -6, 22 0 C16 6, 6 8, 0 0 Z"
            fill="#899477"
            opacity="0.8"
          />
          <path d="M0 0 L18 0" stroke="#FAF7F2" strokeWidth="0.6" strokeLinecap="round" opacity="0.7" />
        </g>
      ))}

      {/* Soft White Watercolor Blossoms with Gold / Wine Stamen */}
      {[
        { cx: 200, cy: 35, r: 9, f: '#FFFFFF' },
        { cx: 168, cy: 30, r: 7, f: '#FAF7F2' },
        { cx: 232, cy: 30, r: 7, f: '#FAF7F2' },
        { cx: 135, cy: 38, r: 5.5, f: '#FFFFFF' },
        { cx: 265, cy: 38, r: 5.5, f: '#FFFFFF' },
      ].map((flower, i) => (
        <g key={i}>
          <circle cx={flower.cx} cy={flower.cy} r={flower.r} fill={flower.f} opacity="0.95" />
          <circle cx={flower.cx} cy={flower.cy} r={flower.r * 0.4} fill="#C5A059" opacity="0.8" />
          <circle cx={flower.cx} cy={flower.cy} r={flower.r * 0.2} fill="#801B20" opacity="0.9" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Botanical Corner Cluster (Leaves & White Flowers on Left Side)
 */
export function BotanicalSideCluster() {
  return (
    <svg viewBox="0 0 120 120" fill="none" className="botanical-side-cluster-svg" aria-hidden="true">
      {/* Curving branch */}
      <path d="M10 110 C20 70, 45 40, 95 20" stroke="#899477" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M25 85 C38 60, 60 50, 85 45" stroke="#A2AD91" strokeWidth="1.2" strokeLinecap="round" />
      
      {/* Sage leaves */}
      <path d="M40 70 C48 55, 62 58, 66 72 C55 76, 45 78, 40 70 Z" fill="#899477" opacity="0.85" />
      <path d="M65 42 C72 28, 86 32, 90 46 C80 50, 70 50, 65 42 Z" fill="#A2AD91" opacity="0.8" />
      <path d="M25 50 C28 35, 42 38, 45 52 C35 56, 28 56, 25 50 Z" fill="#899477" opacity="0.75" />

      {/* White watercolor blossom */}
      <circle cx="50" cy="55" r="9" fill="#FFFFFF" opacity="0.95" />
      <circle cx="50" cy="55" r="3.5" fill="#C5A059" opacity="0.85" />
      <circle cx="75" cy="35" r="7" fill="#FFFFFF" opacity="0.9" />
      <circle cx="75" cy="35" r="2.5" fill="#801B20" opacity="0.8" />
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
          1. TOP BURGUNDY / WINE SECTION WITH TORN PAPER COLLAGE EFFECT
          ==================================================================== */}
      <header className="vintage-wine-header">
        <div className="wine-header-inner">
          <p className="sacred-heading">॥ श्री गणेशाय नमः ॥</p>

          {/* Heading - NOS CASAMOS / WEDDING ANNOUNCEMENT */}
          <div className="heading-eyebrow">
            <span>NOS CASAMOS</span>
          </div>

          {/* Large Burgundy / Gold Calligraphy Names */}
          <h1 className="calligraphy-couple-names">
            Veena <span className="calligraphy-ampersand">&amp;</span> Gopal
          </h1>

          {/* Date Badge: Uppercase serif with generous letter spacing */}
          <div className="vintage-date-row">
            <span className="date-month">FEBRERO</span>
            <div className="date-center">
              <span className="date-day-text">DOMINGO</span>
              <span className="date-number">14</span>
              <span className="date-year">2027</span>
            </div>
          </div>

          {/* Decorative Separator: Thin horizontal line with small heart */}
          <div className="heart-divider">
            <span className="divider-line" />
            <Heart size={14} className="divider-heart-icon" fill="currentColor" />
            <span className="divider-line" />
          </div>

          {/* Countdown Section (FALTAN) in 4 Columns */}
          <div className="vintage-countdown-box">
            <span className="countdown-eyebrow">FALTAN</span>
            <div className="countdown-grid">
              <div className="countdown-col">
                <span className="countdown-value">{padTwo(countdown.days)}</span>
                <span className="countdown-tag">DÍAS</span>
              </div>
              <span className="countdown-separator">:</span>
              <div className="countdown-col">
                <span className="countdown-value">{padTwo(countdown.hours)}</span>
                <span className="countdown-tag">HORAS</span>
              </div>
              <span className="countdown-separator">:</span>
              <div className="countdown-col">
                <span className="countdown-value">{padTwo(countdown.minutes)}</span>
                <span className="countdown-tag">MIN</span>
              </div>
              <span className="countdown-separator">:</span>
              <div className="countdown-col">
                <span className="countdown-value">{padTwo(countdown.seconds)}</span>
                <span className="countdown-tag">SEG</span>
              </div>
            </div>
          </div>
        </div>

        {/* Realistic Torn Paper Bottom Edge */}
        <div className="torn-edge-bottom" aria-hidden="true">
          <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="torn-edge-svg">
            <path
              d="M0 0 L0 18 Q50 34, 100 16 T200 28 T300 12 T400 32 T500 18 T600 36 T700 14 T800 30 T900 16 T1000 34 T1100 18 T1200 28 L1200 0 Z"
              fill="#801B20"
            />
            {/* Torn paper fiber edge highlight */}
            <path
              d="M0 18 Q50 34, 100 16 T200 28 T300 12 T400 32 T500 18 T600 36 T700 14 T800 30 T900 16 T1000 34 T1100 18 T1200 28"
              stroke="rgba(245, 240, 231, 0.4)"
              strokeWidth="1.5"
              fill="none"
            />
          </svg>
        </div>
      </header>

      {/* ====================================================================
          2. CREAM BODY SECTION (Warm Ivory #F5F0E7, B&W Photo, Sage Florals)
          ==================================================================== */}
      <section className="warm-cream-body">
        {/* White botanical flowers and sage greenery placed on the left side */}
        <div className="botanical-left-flourish">
          <BotanicalSideCluster />
        </div>

        {/* Top Botanical Watercolor Garland */}
        <div className="garland-container">
          <BotanicalWatercolorGarland />
        </div>

        {/* Black and White Couple Photograph with Irregular Torn Paper Collage Effect */}
        <div className="torn-photo-wrapper">
          <div className="torn-photo-paper-shadow">
            <div className="torn-photo-container">
              {/* Torn photo top jagged edge */}
              <div className="photo-torn-top" aria-hidden="true" />
              
              <img
                src={couplePortrait}
                alt="Veena and Gopal smiling together"
                className="vintage-bw-photo"
              />

              {/* Torn photo bottom jagged edge */}
              <div className="photo-torn-bottom" aria-hidden="true" />
            </div>
          </div>
          <p className="photo-caption">Veena &amp; Gopal &bull; Forever &amp; Always</p>
        </div>

        {/* Romantic Editorial Message */}
        <div className="romantic-message-card">
          <p className="message-quote">
            &ldquo;Dos corazones, un comienzo silencioso y una promesa para siempre.&rdquo;
          </p>
          <p className="message-sub">
            Acompañados de nuestras familias, tenemos el honor de invitarte a celebrar nuestra boda.
          </p>
        </div>

        {/* Decorative Separator: Thin horizontal line with heart */}
        <div className="heart-divider cream-theme">
          <span className="divider-line" />
          <Heart size={13} className="divider-heart-icon" fill="currentColor" />
          <span className="divider-line" />
        </div>

        {/* ====================================================================
            3. FEATURED RECEPTION CARD (Taj West End)
            ==================================================================== */}
        <div className="vintage-card featured-reception">
          <div className="reception-icon-wrap">
            <svg viewBox="0 0 36 36" fill="none" className="toast-svg">
              <path d="M12 8 L17 19 L17 28 M14 28 L20 28" stroke="#801B20" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M24 8 L19 19 L19 28 M16 28 L22 28" stroke="#801B20" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="18" cy="12" r="1.5" fill="#801B20" />
            </svg>
          </div>

          <span className="reception-time">10:30 hrs.</span>
          <h2 className="reception-title">MUHURTHAM &amp; RECEPCIÓN</h2>
          <p className="reception-venue">THE HERITAGE LAWN &bull; TAJ WEST END</p>
          <p className="reception-city">Bengaluru, Karnataka</p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Taj+West+End+Bengaluru"
            target="_blank"
            rel="noopener noreferrer"
            className="vintage-pill-btn"
          >
            Ver ubicación
          </a>
        </div>

        {/* Decorative Separator */}
        <div className="heart-divider cream-theme">
          <span className="divider-line" />
          <Heart size={13} className="divider-heart-icon" fill="currentColor" />
          <span className="divider-line" />
        </div>

        {/* ====================================================================
            4. ITINERARIO DE ACTIVIDADES (Vertical Milestone Timeline)
            ==================================================================== */}
        <div className="itinerary-wrapper">
          <h3 className="section-serif-heading">ITINERARIO DE ACTIVIDADES</h3>

          <div className="vertical-milestone-tree">
            {/* Center vertical trunk */}
            <div className="timeline-spine" />

            {ITINERARY_STEPS.map((step, idx) => (
              <div
                key={idx}
                className={`timeline-row ${step.side === 'left' ? 'row-left' : 'row-right'}`}
              >
                {/* Center marker node */}
                <div className="timeline-node" />

                {/* Content block */}
                <div className="timeline-block">
                  <div className="timeline-icon-bubble">{step.icon}</div>
                  <div className="timeline-details">
                    <span className="timeline-time">{step.time}</span>
                    <strong className="timeline-title">{step.title}</strong>
                    <span className="timeline-sub">{step.subtitle}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative Separator */}
        <div className="heart-divider cream-theme">
          <span className="divider-line" />
          <Heart size={13} className="divider-heart-icon" fill="currentColor" />
          <span className="divider-line" />
        </div>

        {/* ====================================================================
            5. CÓDIGO DE VESTIMENTA (Attire Card)
            ==================================================================== */}
        <div className="vintage-card dresscode-card">
          <h3 className="section-serif-heading">CÓDIGO DE VESTIMENTA</h3>
          <p className="dresscode-type">Formal &bull; Pasteles y Sedas Tradicionales</p>

          {/* Minimalist Couple Silhouette Illustration */}
          <div className="dresscode-illustration">
            <svg viewBox="0 0 100 120" fill="none" className="attire-svg">
              <g transform="translate(18, 10)">
                <circle cx="16" cy="14" r="8" fill="#573A36" />
                <path d="M6 30 L26 30 L24 95 L8 95 Z" fill="#573A36" />
                <polygon points="16,30 13,50 19,50" fill="#FFFFFF" />
                <polygon points="16,34 14,37 18,37" fill="#801B20" />
              </g>
              <g transform="translate(48, 10)">
                <circle cx="18" cy="14" r="8" fill="#573A36" />
                <path d="M12 28 C12 28, 8 50, 0 95 L36 95 C28 50, 24 28, 24 28 Z" fill="#573A36" />
                <circle cx="18" cy="28" r="3" fill="#C5A059" />
              </g>
            </svg>
          </div>

          <p className="dresscode-note">
            Con mucho cariño, les pedimos tonos pasteles, marfil y elegancia tradicional.
          </p>
        </div>

        {/* Bottom Garland */}
        <div className="garland-container" style={{ marginTop: '2.5rem' }}>
          <BotanicalWatercolorGarland />
        </div>

        {/* ====================================================================
            6. RSVP CONFIRMATION FORM
            ==================================================================== */}
        <div className="vintage-card rsvp-card">
          <span className="rsvp-eyebrow">CONFIRMACIÓN</span>
          <h3 className="rsvp-main-title">R. S. V. P.</h3>
          <p className="rsvp-deadline">Favor de confirmar antes del 15 de Enero de 2027</p>

          {!rsvpSubmitted ? (
            <form className="vintage-rsvp-form" onSubmit={handleRsvpSubmit}>
              <input
                type="text"
                required
                placeholder="Nombre completo"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="vintage-input"
              />

              <div className="vintage-toggle-group">
                <button
                  type="button"
                  className={`vintage-toggle-btn ${attending === 'yes' ? 'is-active' : ''}`}
                  onClick={() => setAttending('yes')}
                >
                  Sí, asistiré
                </button>
                <button
                  type="button"
                  className={`vintage-toggle-btn ${attending === 'no' ? 'is-active' : ''}`}
                  onClick={() => setAttending('no')}
                >
                  No podré asistir
                </button>
              </div>

              {attending === 'yes' && (
                <div className="vintage-form-row">
                  <select
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(e.target.value)}
                    className="vintage-select"
                  >
                    <option value="1">1 Invitado</option>
                    <option value="2">2 Invitados</option>
                    <option value="3">3 Invitados</option>
                    <option value="4">4 Invitados</option>
                  </select>

                  <select
                    value={dietary}
                    onChange={(e) => setDietary(e.target.value)}
                    className="vintage-select"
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
                className="vintage-textarea"
              />

              <button type="submit" className="vintage-submit-btn">
                Confirmar Asistencia
              </button>
            </form>
          ) : (
            <div className="rsvp-success-box">
              <p className="success-greeting">¡Muchas Gracias, {fullName}!</p>
              <p className="success-message">
                {attending === 'yes'
                  ? `Hemos registrado con mucha alegría tu asistencia (${guestsCount} invitados, ${dietary}).`
                  : 'Agradecemos de corazón tus cálidos deseos y bendiciones.'}
              </p>
              <button
                type="button"
                className="vintage-outline-btn"
                onClick={() => setRsvpSubmitted(false)}
              >
                Modificar respuesta
              </button>
            </div>
          )}
        </div>

        {/* Footer Monogram & Replay Button */}
        <footer className="vintage-footer">
          <div className="vintage-monogram">
            <span>V</span> <span className="monogram-amp">&amp;</span> <span>G</span>
          </div>
          <p className="footer-date-text">14 de Febrero de 2027 &bull; Bengaluru</p>
          <div className="footer-actions">
            <button type="button" className="vintage-outline-btn" onClick={onReplayEnvelope}>
              Ver sobre digital nuevamente
            </button>
          </div>
        </footer>
      </section>
    </main>
  );
}
