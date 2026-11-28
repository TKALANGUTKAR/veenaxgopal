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
import userTornEdgePng from '../assets/user-torn-edge.png';
import { downloadIcsFile, getGoogleCalendarUrl } from '../utils/calendar';
import '../styles/invitation.css';

// Wedding date target: Sunday, February 14, 2027
const WEDDING_DATE = new Date('2027-02-14T10:30:00+05:30').getTime();

// Traditional Indian Wedding Itinerary Milestones
const ITINERARY_STEPS = [
  {
    time: '10:00 AM',
    title: 'HALDI CEREMONY',
    subtitle: 'Auspicious Turmeric Rituals & Blessings',
    side: 'right',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="step-svg-icon">
        {/* Haldi Kalash / Turmeric Bowl with Marigold */}
        <path d="M10 28 C10 20, 14 16, 20 16 C26 16, 30 20, 30 28" stroke="#801B20" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M8 28 L32 28" stroke="#801B20" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="20" cy="12" r="3.5" fill="#C5A059" />
        <path d="M14 10 C17 7, 23 7, 26 10" stroke="#801B20" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    time: '04:00 PM',
    title: 'MEHENDI CELEBRATION',
    subtitle: 'Henna Art, Folk Music & High Tea',
    side: 'left',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="step-svg-icon">
        {/* Henna Hand / Paisley Mandala Motif */}
        <path d="M14 30 C12 24, 12 18, 14 12 C16 10, 18 10, 19 14 L20 18 L21 14 C22 10, 24 10, 26 12 C28 18, 28 24, 26 30" stroke="#801B20" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="20" cy="24" r="2.5" fill="#801B20" />
        <path d="M16 28 C18 31, 22 31, 24 28" stroke="#801B20" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    time: '07:30 PM',
    title: 'SANGEET NIGHT',
    subtitle: 'Musical Extravaganza, Dance & Cocktails',
    side: 'right',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="step-svg-icon">
        {/* Dholak / Indian Drum & Musical Notes */}
        <ellipse cx="20" cy="20" rx="12" ry="7" transform="rotate(-25 20 20)" stroke="#801B20" strokeWidth="1.8" />
        <path d="M10 16 L22 30" stroke="#801B20" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M18 10 L30 24" stroke="#801B20" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="29" cy="9" r="1.8" fill="#801B20" />
        <path d="M29 9 L29 4 L34 6" stroke="#801B20" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    time: '10:30 AM',
    title: 'MUHURTHAM',
    subtitle: 'Sacred Vedic Vows & Pheras',
    side: 'left',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="step-svg-icon">
        {/* Mandapam / Sacred Altar with Arch */}
        <path d="M8 32 L8 16 L20 8 L32 16 L32 32" stroke="#801B20" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 32 L36 32" stroke="#801B20" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M14 32 L14 20 L26 20 L26 32" stroke="#801B20" strokeWidth="1.6" />
        <circle cx="20" cy="14" r="2" fill="#801B20" />
      </svg>
    ),
  },
  {
    time: '07:00 PM',
    title: 'GRAND RECEPTION',
    subtitle: 'Gourmet Feast, Toasts & Celebrations',
    side: 'right',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="step-svg-icon">
        {/* Toasting Champagne & Grand Chandelier */}
        <path d="M14 10 L19 20 L19 28 M16 28 L22 28" stroke="#801B20" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M26 10 L21 20 L21 28 M18 28 L24 28" stroke="#801B20" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="20" cy="14" r="1.5" fill="#801B20" />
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

          {/* Heading - SHUBH VIVAH / WEDDING CELEBRATIONS */}
          <div className="heading-eyebrow">
            <span>SHUBH VIVAH &bull; WE ARE GETTING MARRIED</span>
          </div>

          {/* Large Burgundy / Gold Calligraphy Names */}
          <h1 className="calligraphy-couple-names">
            Veena <span className="calligraphy-ampersand">&amp;</span> Gopal
          </h1>

          {/* Date Badge: Uppercase serif with generous letter spacing */}
          <div className="vintage-date-row">
            <span className="date-month">FEBRUARY</span>
            <div className="date-center">
              <span className="date-day-text">SUNDAY</span>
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

          {/* Countdown Section in 4 Columns */}
          <div className="vintage-countdown-box">
            <span className="countdown-eyebrow">COUNTDOWN TO CELEBRATION</span>
            <div className="countdown-grid">
              <div className="countdown-col">
                <span className="countdown-value">{padTwo(countdown.days)}</span>
                <span className="countdown-tag">DAYS</span>
              </div>
              <span className="countdown-separator">:</span>
              <div className="countdown-col">
                <span className="countdown-value">{padTwo(countdown.hours)}</span>
                <span className="countdown-tag">HOURS</span>
              </div>
              <span className="countdown-separator">:</span>
              <div className="countdown-col">
                <span className="countdown-value">{padTwo(countdown.minutes)}</span>
                <span className="countdown-tag">MIN</span>
              </div>
              <span className="countdown-separator">:</span>
              <div className="countdown-col">
                <span className="countdown-value">{padTwo(countdown.seconds)}</span>
                <span className="countdown-tag">SEC</span>
              </div>
            </div>
          </div>
        </div>

        {/* Exact Torn Paper Ripped Edge Seam */}
        <div className="exact-torn-seam-wrap" aria-hidden="true">
          <img
            src={userTornEdgePng}
            alt=""
            className="exact-torn-seam-img"
          />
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
            &ldquo;Two souls, one sacred journey, and a lifetime of love and blessings.&rdquo;
          </p>
          <p className="message-sub">
            Together with their families, Veena &amp; Gopal joyfully invite you to grace their auspicious wedding celebrations with your presence.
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

          <span className="reception-time">Sunday &bull; 07:00 PM Onwards</span>
          <h2 className="reception-title">GRAND WEDDING RECEPTION</h2>
          <p className="reception-venue">THE HERITAGE LAWN &bull; TAJ WEST END</p>
          <p className="reception-city">Race Course Road, Bengaluru, Karnataka</p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Taj+West+End+Bengaluru"
            target="_blank"
            rel="noopener noreferrer"
            className="vintage-pill-btn"
          >
            View Venue &bull; Google Maps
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
          <h3 className="section-serif-heading">WEDDING ITINERARY &amp; CEREMONIES</h3>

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
          <h3 className="section-serif-heading">DRESS CODE</h3>
          <p className="dresscode-type">Traditional Indian Silks &bull; Festive Ethnic Attire</p>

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
            We kindly request your presence in elegant Indian ethnic wear, pastels, or traditional festive silks.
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
          <span className="rsvp-eyebrow">CELEBRATE WITH US</span>
          <h3 className="rsvp-main-title">R. S. V. P.</h3>
          <p className="rsvp-deadline">Please confirm your attendance by January 15, 2027</p>

          {!rsvpSubmitted ? (
            <form className="vintage-rsvp-form" onSubmit={handleRsvpSubmit}>
              <input
                type="text"
                required
                placeholder="Full Name"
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
                  Yes, Attending
                </button>
                <button
                  type="button"
                  className={`vintage-toggle-btn ${attending === 'no' ? 'is-active' : ''}`}
                  onClick={() => setAttending('no')}
                >
                  Regretfully Decline
                </button>
              </div>

              {attending === 'yes' && (
                <div className="vintage-form-row">
                  <select
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(e.target.value)}
                    className="vintage-select"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                  </select>

                  <select
                    value={dietary}
                    onChange={(e) => setDietary(e.target.value)}
                    className="vintage-select"
                  >
                    <option value="Vegetarian">Pure Vegetarian</option>
                    <option value="Jain">Jain Menu</option>
                    <option value="Traditional">Traditional South Indian Sadya</option>
                  </select>
                </div>
              )}

              <textarea
                placeholder="Warm blessings or note for the couple..."
                value={blessingNote}
                onChange={(e) => setBlessingNote(e.target.value)}
                className="vintage-textarea"
              />

              <button type="submit" className="vintage-submit-btn">
                Confirm Attendance
              </button>
            </form>
          ) : (
            <div className="rsvp-success-box">
              <p className="success-greeting">Thank You, {fullName}!</p>
              <p className="success-message">
                {attending === 'yes'
                  ? `Your presence has been joyfully recorded (${guestsCount} guests, ${dietary}). We look forward to celebrating with you!`
                  : 'Thank you for your warm wishes and blessings for our new beginning.'}
              </p>
              <button
                type="button"
                className="vintage-outline-btn"
                onClick={() => setRsvpSubmitted(false)}
              >
                Change Response
              </button>
            </div>
          )}
        </div>

        {/* Footer Monogram & Replay Button */}
        <footer className="vintage-footer">
          <div className="vintage-monogram">
            <span>V</span> <span className="monogram-amp">&amp;</span> <span>G</span>
          </div>
          <p className="footer-date-text">February 14, 2027 &bull; Bengaluru, India</p>
          <div className="footer-actions">
            <button type="button" className="vintage-outline-btn" onClick={onReplayEnvelope}>
              View Digital Envelope Again
            </button>
          </div>
        </footer>
      </section>
    </main>
  );
}
