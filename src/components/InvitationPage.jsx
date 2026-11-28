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
  Plane,
  Sparkles,
} from 'lucide-react';
import {
  BotanicalCornerSpray,
  BotanicalLineCrest,
  BotanicalWreathMonogram,
  FloatingOliveStem,
} from './BotanicalArt';
import { downloadIcsFile, getGoogleCalendarUrl } from '../utils/calendar';
import couplePortrait from '../assets/couple-portrait.jpg';
import '../styles/invitation.css';

const WEDDING_DATE_TARGET = new Date('2027-02-14T10:30:00+05:30').getTime();

const EVENTS = [
  {
    id: 'mehendi',
    badge: 'Day One • Joy & Rhythm',
    title: 'Mehendi & Sangeet',
    dateLabel: 'Saturday, February 13, 2027',
    timeLabel: '4:30 PM Onwards',
    venueName: 'The Courtyard Lawn',
    venueAddress: 'Taj West End, Race Course Road, Bengaluru',
    startIso: '2027-02-13T16:30',
    endIso: '2027-02-13T22:30',
    targetTimestamp: new Date('2027-02-13T16:30:00+05:30').getTime(),
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Taj+West+End+Bengaluru',
    attire: 'Attire: Pastels & Sage Botanicals',
    description: 'An evening of henna, floral garlands, music, and joyous celebration under the banyan trees.',
  },
  {
    id: 'muhurtham',
    badge: 'Day Two • Sacred Union',
    title: 'Muhurtham Ceremony',
    dateLabel: 'Sunday, February 14, 2027',
    timeLabel: '10:30 AM – 1:00 PM',
    venueName: 'The Heritage Mandapam',
    venueAddress: 'Taj West End, Race Course Road, Bengaluru',
    startIso: '2027-02-14T10:30',
    endIso: '2027-02-14T13:00',
    targetTimestamp: new Date('2027-02-14T10:30:00+05:30').getTime(),
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Taj+West+End+Bengaluru',
    attire: 'Attire: Traditional Silks & Ivory',
    description: 'Sacred Vedic chants, traditional rituals, and the auspicious Muhurtham followed by Sadya lunch.',
  },
  {
    id: 'reception',
    badge: 'Day Two • Evening Gala',
    title: 'Grand Reception',
    dateLabel: 'Sunday, February 14, 2027',
    timeLabel: '7:30 PM Onwards',
    venueName: 'The Royal Ballroom',
    venueAddress: 'Taj West End, Race Course Road, Bengaluru',
    startIso: '2027-02-14T19:30',
    endIso: '2027-02-14T23:30',
    targetTimestamp: new Date('2027-02-14T19:30:00+05:30').getTime(),
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Taj+West+End+Bengaluru',
    attire: 'Attire: Evening Champagne & Gold',
    description: 'Candlelit dinner, toasts, and celebratory music as we welcome the newlyweds together.',
  },
];

function padTwo(val) {
  return String(Math.max(0, val)).padStart(2, '0');
}

function getTimeRemaining(target = WEDDING_DATE_TARGET) {
  const diff = Math.max(0, target - Date.now());
  return {
    diff,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function InvitationPage({ isRevealed, onReplayEnvelope }) {
  const [activeEventId, setActiveEventId] = useState('muhurtham');
  const [activeTargetDate, setActiveTargetDate] = useState(WEDDING_DATE_TARGET);
  const [countdown, setCountdown] = useState(() => getTimeRemaining(WEDDING_DATE_TARGET));
  const [openCalendarId, setOpenCalendarId] = useState(null);
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [addressCopied, setAddressCopied] = useState(false);

  // When activeEventId changes, smoothly update the tracked date target
  const handleSelectEvent = (event, shouldScroll = false) => {
    setActiveEventId(event.id);
    setActiveTargetDate(event.targetTimestamp);
    setCountdown(getTimeRemaining(event.targetTimestamp));

    if (shouldScroll) {
      const cardEl = document.getElementById(`event-card-${event.id}`);
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  const activeEvent = EVENTS.find((e) => e.id === activeEventId) || EVENTS[1];

  // RSVP state
  const [fullName, setFullName] = useState('');
  const [attending, setAttending] = useState('yes');
  const [guestsCount, setGuestsCount] = useState('2');
  const [dietary, setDietary] = useState('Vegetarian');
  const [selectedEvents, setSelectedEvents] = useState([
    'Mehendi & Sangeet',
    'Muhurtham Ceremony',
    'Grand Reception',
  ]);
  const [blessingNote, setBlessingNote] = useState('');
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  const storySectionRef = useRef(null);

  // Close open calendar menu when clicking outside
  useEffect(() => {
    if (!openCalendarId) return;
    const handleOutside = (e) => {
      if (!e.target.closest('.event-actions')) {
        setOpenCalendarId(null);
      }
    };
    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, [openCalendarId]);

  const handleCopyAddress = async () => {
    const address = 'Taj West End, 25 Race Course Road, High Grounds, Bengaluru, Karnataka 560001';
    try {
      await navigator.clipboard.writeText(address);
      setAddressCopied(true);
      window.setTimeout(() => setAddressCopied(false), 2400);
    } catch {
      setAddressCopied(false);
    }
  };

  // Live countdown ticker tracking whichever event is active
  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getTimeRemaining(activeTargetDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeTargetDate]);

  // Scroll-reveal IntersectionObserver
  useEffect(() => {
    if (!isRevealed) return;
    const targets = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isRevealed]);

  // Subtle parallax for Story botanical stems
  useEffect(() => {
    if (!isRevealed) return;
    let rafId = null;

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        if (!storySectionRef.current) return;
        const rect = storySectionRef.current.getBoundingClientRect();
        const centerOffset = rect.top + rect.height / 2 - window.innerHeight / 2;
        setParallaxOffset(Math.max(-45, Math.min(45, centerOffset * -0.09)));
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isRevealed]);

  const toggleEventCheckbox = (eventTitle) => {
    setSelectedEvents((prev) =>
      prev.includes(eventTitle)
        ? prev.filter((item) => item !== eventTitle)
        : [...prev, eventTitle]
    );
  };

  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim()) return;
    setRsvpSubmitted(true);
  };

  return (
    <main className={`invitation-shell ${isRevealed ? 'is-revealed' : ''}`}>
      {/* 1. Invitation Header */}
      <header className="hero-invitation" id="invitation-top">
        <div className="hero-arch-card">
          {/* Thin scalloped inner arch SVG framing */}
          <svg
            viewBox="0 0 680 180"
            className="hero-scallop-rim"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M28 176 C28 74, 175 18, 340 18 C505 18, 652 74, 652 176"
              stroke="#D2C7BA"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
            <circle cx="340" cy="18" r="3.5" fill="#FAF7F2" stroke="#8A8E7A" strokeWidth="1" />
          </svg>

          <BotanicalCornerSpray className="hero-corner-floral bottom-left" />
          <BotanicalCornerSpray className="hero-corner-floral bottom-right" flipX />

          <p className="sacred-line reveal is-visible">॥ श्री गणेशाय नमः ॥</p>
          <p className="eyebrow reveal is-visible reveal-delay-1">
            Together with their families
          </p>

          <h1 className="couple-names reveal is-visible reveal-delay-2">
            Veena <span className="amp">&amp;</span> Gopal
          </h1>

          <div className="hairline-divider reveal is-visible reveal-delay-2" style={{ marginBottom: '1rem' }}>
            <BotanicalLineCrest className="" />
          </div>

          <p className="body-copy reveal is-visible reveal-delay-3" style={{ maxWidth: 460, margin: '0 auto 1.2rem' }}>
            Request the honour of your gracious presence and blessings as they begin their
            sacred journey together.
          </p>

          <div className="date-city-frame reveal is-visible reveal-delay-3">
            <span className="date-city-main">Sunday, February 14, 2027</span>
            <span className="date-city-sub">Taj West End &bull; Bengaluru</span>
          </div>

          {/* Live Minimalist Countdown Timer - Dynamically tracks active event */}
          <div className="countdown-tracker-header reveal is-visible reveal-delay-4">
            <span className="tracking-event-label">
              Tracking: <strong>{activeEvent.title}</strong> &bull; {activeEvent.dateLabel.split(',')[1]?.trim()}
            </span>
          </div>

          <div
            className="countdown-grid reveal is-visible reveal-delay-4"
            aria-label="Countdown to the wedding"
          >
            <div className="countdown-cell">
              <span className="countdown-num">{padTwo(countdown.days)}</span>
              <span className="countdown-label">Days</span>
            </div>
            <div className="countdown-cell">
              <span className="countdown-num">{padTwo(countdown.hours)}</span>
              <span className="countdown-label">Hours</span>
            </div>
            <div className="countdown-cell">
              <span className="countdown-num">{padTwo(countdown.minutes)}</span>
              <span className="countdown-label">Minutes</span>
            </div>
            <div className="countdown-cell">
              <span className="countdown-num">{padTwo(countdown.seconds)}</span>
              <span className="countdown-label">Seconds</span>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Our Story / A Note of Love */}
      <section className="story-section" id="our-story" ref={storySectionRef} aria-labelledby="story-title">
        <div
          className="story-parallax-stem left"
          style={{ transform: `translate3d(0, calc(-50% + ${parallaxOffset}px), 0)` }}
        >
          <FloatingOliveStem />
        </div>
        <div
          className="story-parallax-stem right"
          style={{ transform: `translate3d(0, calc(-50% - ${parallaxOffset}px), 0)` }}
        >
          <FloatingOliveStem mirrored />
        </div>

        <div className="story-content reveal">
          <p className="eyebrow">A Note of Love</p>
          <h2 id="story-title" className="section-heading" style={{ marginTop: '0.65rem' }}>
            Two Hearts, One Quiet Beginning
          </h2>

          <figure className="story-portrait-wrap">
            <div className="story-portrait-arch">
              <img
                src={couplePortrait}
                alt="Veena and Gopal smiling together"
                className="story-portrait-img"
              />
              <div className="story-portrait-vignette" aria-hidden="true" />
            </div>
            <BotanicalCornerSpray className="story-portrait-botanical" flipX />
            <figcaption className="story-portrait-caption">
              Veena &amp; Gopal
            </figcaption>
          </figure>

          <p className="story-quote">
            &ldquo;What began over unhurried conversations and shared morning filter coffee
            grew gently into a lifelong promise.&rdquo;
          </p>

          <p className="body-copy story-dropcap">
            Through seasons of laughter, family traditions, and quiet everyday magic, we have
            discovered our truest home in one another. Having you beside us as our families
            unite under open skies and blooming jasmine means the world to us. Come celebrate
            an intimate weekend of music, sacred vows, and cherished memories.
          </p>
        </div>
      </section>

      {/* 3. Wedding Celebrations (Events Timeline) */}
      <section className="events-section container-wide" id="celebrations" aria-labelledby="events-title">
        <div className="section-header reveal">
          <p className="eyebrow">Wedding Celebrations</p>
          <h2 id="events-title" className="section-heading" style={{ marginTop: '0.65rem' }}>
            Three Moments to Cherish
          </h2>
          <p className="body-copy" style={{ marginTop: '0.8rem' }}>
            Join us across two sunlit days of music, sacred rituals, and celebratory feasts.
          </p>

          {/* Interactive Timeline Bar */}
          <div className="interactive-timeline-container" role="tablist" aria-label="Celebration events timeline">
            <div className="timeline-gold-track">
              <div
                className="timeline-gold-progress"
                style={{
                  width:
                    activeEventId === 'mehendi'
                      ? '0%'
                      : activeEventId === 'muhurtham'
                      ? '50%'
                      : '100%',
                }}
              />
            </div>
            <div className="timeline-nodes-wrap">
              {EVENTS.map((ev, idx) => {
                const isSelected = ev.id === activeEventId;
                const rem = getTimeRemaining(ev.targetTimestamp);
                return (
                  <button
                    key={ev.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectEvent(ev, true)}
                    className={`timeline-step-btn ${isSelected ? 'is-active' : ''}`}
                  >
                    <div className="timeline-node-dot">
                      <span className="timeline-node-inner" />
                    </div>
                    <span className="timeline-step-day">Step 0{idx + 1}</span>
                    <strong className="timeline-step-title">{ev.title}</strong>
                    <span className="timeline-step-date">
                      {ev.dateLabel.split(',')[1]?.trim() || ev.dateLabel}
                    </span>
                    <span className="timeline-step-countdown-pill">
                      {rem.days > 0 ? `${rem.days}d ${rem.hours}h left` : `${rem.hours}h ${rem.minutes}m left`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="events-grid">
          {EVENTS.map((ev, index) => {
            const isCalOpen = openCalendarId === ev.id;
            const isCurrentActive = ev.id === activeEventId;
            const cardRem = getTimeRemaining(ev.targetTimestamp);
            return (
              <article
                key={ev.id}
                id={`event-card-${ev.id}`}
                className={`event-arch-card reveal reveal-delay-${index + 1} ${
                  isCurrentActive ? 'event-card-selected' : ''
                }`}
                onClick={() => handleSelectEvent(ev, false)}
              >
                {/* Active Tracking Ribbon Pill */}
                {isCurrentActive && (
                  <div className="event-active-indicator">
                    <span>✦ Currently Tracking ✦</span>
                  </div>
                )}

                {/* Scalloped decorative arch crest */}
                <svg viewBox="0 0 120 28" className="event-scallop-top" fill="none" aria-hidden="true">
                  <path
                    d="M6 22 C18 22, 24 10, 36 10 C48 10, 50 4, 60 4 C70 4, 72 10, 84 10 C96 10, 102 22, 114 22"
                    stroke="#D2C7BA"
                    strokeWidth="1.2"
                  />
                  <circle cx="60" cy="14" r="3.5" fill="#FAF7F2" stroke="#8A8E7A" strokeWidth="0.9" />
                </svg>

                <span className="event-badge">{ev.badge}</span>
                <h3 className="event-title">{ev.title}</h3>
                <p className="body-copy" style={{ fontSize: '0.86rem', marginBottom: '0.85rem' }}>
                  {ev.description}
                </p>
                <span className="event-attire-pill">{ev.attire}</span>

                {/* Inline Card Countdown Tracker */}
                <div className="event-card-countdown-box">
                  <span className="countdown-box-label">Event Countdown</span>
                  <div className="countdown-box-values">
                    <span><strong>{cardRem.days}</strong>d</span>
                    <span>:</span>
                    <span><strong>{cardRem.hours}</strong>h</span>
                    <span>:</span>
                    <span><strong>{cardRem.minutes}</strong>m</span>
                    <span>:</span>
                    <span><strong>{cardRem.seconds}</strong>s</span>
                  </div>
                </div>

                <div className="event-meta">
                  <div className="event-meta-row">
                    <Clock size={14} strokeWidth={1.6} style={{ color: 'var(--gold-bright)' }} />
                    <span>{ev.dateLabel}</span>
                  </div>
                  <div className="event-meta-sub">{ev.timeLabel}</div>
                  <div className="event-meta-row" style={{ marginTop: '0.25rem' }}>
                    <MapPin size={14} strokeWidth={1.6} style={{ color: 'var(--gold-bright)' }} />
                    <span>{ev.venueName}</span>
                  </div>
                  <div className="event-meta-sub">{ev.venueAddress}</div>
                </div>

                <div className="event-actions" onClick={(e) => e.stopPropagation()}>
                  <a
                    href={ev.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-linen"
                  >
                    <MapPin size={13} strokeWidth={1.6} />
                    View on Google Maps
                  </a>

                  <button
                    type="button"
                    className="btn-outline-linen"
                    onClick={() => setOpenCalendarId(isCalOpen ? null : ev.id)}
                  >
                    <CalendarPlus size={13} strokeWidth={1.6} />
                    Add to Calendar
                  </button>

                  {isCalOpen && (
                    <div className="calendar-popover" role="menu">
                      <a
                        href={getGoogleCalendarUrl({
                          title: `Veena & Gopal — ${ev.title}`,
                          startIso: ev.startIso,
                          endIso: ev.endIso,
                          location: `${ev.venueName}, ${ev.venueAddress}`,
                          description: ev.description,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="calendar-popover-item"
                        onClick={() => setOpenCalendarId(null)}
                      >
                        <ExternalLink size={13} />
                        Google Calendar
                      </a>
                      <button
                        type="button"
                        className="calendar-popover-item"
                        onClick={() => {
                          downloadIcsFile({
                            title: `Veena & Gopal — ${ev.title}`,
                            startIso: ev.startIso,
                            endIso: ev.endIso,
                            location: `${ev.venueName}, ${ev.venueAddress}`,
                            description: ev.description,
                            filename: `veena-gopal-${ev.id}`,
                          });
                          setOpenCalendarId(null);
                        }}
                      >
                        <Download size={13} />
                        Apple / Outlook (.ics)
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. Venue & Travel Details */}
      <section className="venue-section container-narrow" id="travel" aria-labelledby="venue-title">
        <div className="section-header reveal">
          <p className="eyebrow">Venue &amp; Travel</p>
          <h2 id="venue-title" className="section-heading" style={{ marginTop: '0.65rem' }}>
            Gathering in Bengaluru
          </h2>
        </div>

        <div className="venue-highlights reveal">
          <span>45 min from BLR Airport</span>
          <span className="venue-dot" aria-hidden="true">&bull;</span>
          <span>Valet Parking Available</span>
          <span className="venue-dot" aria-hidden="true">&bull;</span>
          <span>Reserved Heritage Stay</span>
        </div>

        <div className="venue-card reveal">
          <div className="venue-col">
            <h3 className="venue-subheading">The Venue &amp; Attire</h3>

            <div className="detail-item">
              <MapPin size={18} strokeWidth={1.5} className="detail-icon" />
              <div>
                <p className="detail-title">Taj West End, Bengaluru</p>
                <p className="body-copy" style={{ fontSize: '0.88rem' }}>
                  25 Race Course Road, High Grounds, Bengaluru, Karnataka 560001
                </p>
              </div>
            </div>

            <div className="detail-item">
              <Sparkles size={18} strokeWidth={1.5} className="detail-icon" />
              <div>
                <p className="detail-title">Dress Code</p>
                <p className="body-copy" style={{ fontSize: '0.88rem' }}>
                  <em>Pastels &amp; Traditional Elegance.</em> Soft sage, antique ivory,
                  champagne silk sarees, kurtas, and breathable botanical tones are warmly encouraged.
                </p>
              </div>
            </div>

            <div className="venue-btn-row">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Taj+West+End+Bengaluru"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-linen"
              >
                <ExternalLink size={13} strokeWidth={1.6} />
                Open Venue Directions
              </a>
              <button
                type="button"
                className="btn-outline-linen"
                onClick={handleCopyAddress}
              >
                {addressCopied ? <Check size={13} strokeWidth={1.7} /> : <Copy size={13} strokeWidth={1.6} />}
                {addressCopied ? 'Address Copied' : 'Copy Address'}
              </button>
            </div>
          </div>

          <div className="venue-col">
            <h3 className="venue-subheading">Travel &amp; Stay</h3>

            <div className="detail-item">
              <Plane size={18} strokeWidth={1.5} className="detail-icon" />
              <div>
                <p className="detail-title">Airport &amp; Transfers</p>
                <p className="body-copy" style={{ fontSize: '0.88rem' }}>
                  Kempegowda International Airport (BLR) is approximately 45 minutes from Race Course Road.
                  Complimentary chauffeur pickups are arranged for outstation guests on request.
                </p>
              </div>
            </div>

            <div className="detail-item">
              <Heart size={18} strokeWidth={1.5} className="detail-icon" />
              <div>
                <p className="detail-title">Accommodations</p>
                <p className="body-copy" style={{ fontSize: '0.88rem' }}>
                  A curated block of heritage rooms is reserved at <strong>Taj West End</strong> and{' '}
                  <strong>The Chancery Pavilion</strong>. Mention <em>&ldquo;Veena &amp; Gopal Wedding&rdquo;</em>{' '}
                  when confirming your stay.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive RSVP Form */}
      <section className="rsvp-section container-narrow" id="rsvp" aria-labelledby="rsvp-title">
        <div className="rsvp-card reveal">
          <BotanicalCornerSpray className="rsvp-corner-floral top-left" flipY />
          <BotanicalCornerSpray className="rsvp-corner-floral bottom-right" flipX />

          <div style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
            <p className="eyebrow">Kindly Respond by January 15, 2027</p>
            <h2 id="rsvp-title" className="section-heading" style={{ marginTop: '0.6rem' }}>
              R.S.V.P.
            </h2>
            <p className="body-copy" style={{ marginTop: '0.6rem' }}>
              Please let us know which celebrations you will be gracing with your presence.
            </p>
          </div>

          {!rsvpSubmitted ? (
            <form className="rsvp-form" onSubmit={handleRsvpSubmit}>
              <div className="form-field">
                <label className="form-label" htmlFor="rsvp-name">
                  Full Name
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  placeholder="e.g., Ananya & Vikram Rao"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="form-input"
                />
              </div>

              <div className="form-field">
                <span className="form-label">Attendance</span>
                <div className="attendance-toggle" role="radiogroup" aria-label="Attendance">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={attending === 'yes'}
                    className={`toggle-option ${attending === 'yes' ? 'active' : ''}`}
                    onClick={() => setAttending('yes')}
                  >
                    Joyfully Accepts
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={attending === 'no'}
                    className={`toggle-option ${attending === 'no' ? 'active' : ''}`}
                    onClick={() => setAttending('no')}
                  >
                    Regretfully Declines
                  </button>
                </div>
              </div>

              {attending === 'yes' && (
                <>
                  <div className="form-row-two">
                    <div className="form-field">
                      <label className="form-label" htmlFor="rsvp-guests">
                        Number of Guests
                      </label>
                      <select
                        id="rsvp-guests"
                        value={guestsCount}
                        onChange={(e) => setGuestsCount(e.target.value)}
                        className="form-select"
                      >
                        <option value="1">1 Guest</option>
                        <option value="2">2 Guests</option>
                        <option value="3">3 Guests</option>
                        <option value="4">4 Guests</option>
                        <option value="5">5 Guests</option>
                        <option value="6">6 Guests</option>
                      </select>
                    </div>

                    <div className="form-field">
                      <label className="form-label" htmlFor="rsvp-dietary">
                        Dietary Preference
                      </label>
                      <select
                        id="rsvp-dietary"
                        value={dietary}
                        onChange={(e) => setDietary(e.target.value)}
                        className="form-select"
                      >
                        <option value="Vegetarian">Traditional Vegetarian</option>
                        <option value="Jain">Jain Vegetarian</option>
                        <option value="Vegan">Plant-Based / Vegan</option>
                        <option value="No Preference">No Special Preference</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-field">
                    <span className="form-label">Events Attending</span>
                    <div className="checkbox-grid">
                      {EVENTS.map((ev) => (
                        <label key={ev.id} className="checkbox-row">
                          <input
                            type="checkbox"
                            checked={selectedEvents.includes(ev.title)}
                            onChange={() => toggleEventCheckbox(ev.title)}
                          />
                          <span>
                            {ev.title}{' '}
                            <span style={{ color: 'var(--ink-secondary)', fontSize: '0.8rem' }}>
                              ({ev.dateLabel.split(',')[1]?.trim()})
                            </span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <div className="form-field">
                <label className="form-label" htmlFor="rsvp-note">
                  Leave a Blessing or Note for the Couple
                </label>
                <textarea
                  id="rsvp-note"
                  placeholder="Share your warm wishes, dietary notes, or favourite song for the sangeet..."
                  value={blessingNote}
                  onChange={(e) => setBlessingNote(e.target.value)}
                  className="form-textarea"
                />
              </div>

              <button type="submit" className="btn-sage-submit">
                Confirm Attendance &amp; Blessings
              </button>
            </form>
          ) : (
            <div className="rsvp-confirmation" role="status" aria-live="polite">
              <BotanicalLineCrest />
              <h3
                className="font-serif"
                style={{ fontSize: '2rem', fontWeight: 400, marginTop: '1rem' }}
              >
                Thank You, {fullName}
              </h3>
              <p className="body-copy" style={{ maxWidth: 460, margin: '0.8rem auto 1.4rem' }}>
                {attending === 'yes'
                  ? `We are overjoyed to welcome your party of ${guestsCount} (${dietary}) to celebrate with us${
                      selectedEvents.length
                        ? ` at ${selectedEvents.join(', ')}`
                        : ''
                    }.`
                  : 'We will dearly miss your presence in person, and thank you wholeheartedly for your warm wishes and blessings.'}
              </p>
              {blessingNote.trim() && (
                <p
                  className="font-serif"
                  style={{
                    fontStyle: 'italic',
                    fontSize: '1.15rem',
                    color: 'var(--ink-primary)',
                    maxWidth: 440,
                    margin: '0 auto 1.6rem',
                    padding: '0.85rem 1.25rem',
                    borderTop: '1px solid var(--border-sand-light)',
                    borderBottom: '1px solid var(--border-sand-light)',
                  }}
                >
                  &ldquo;{blessingNote}&rdquo;
                </p>
              )}
              <button
                type="button"
                className="btn-outline-linen"
                onClick={() => setRsvpSubmitted(false)}
              >
                Update Response
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 6. Footer */}
      <footer className="wedding-footer container-narrow reveal">
        <BotanicalWreathMonogram />

        <p
          className="font-serif"
          style={{
            fontStyle: 'italic',
            fontSize: '1.35rem',
            color: 'var(--ink-primary)',
          }}
        >
          With warmth, gratitude, and endless love
        </p>
        <p className="eyebrow" style={{ marginTop: '0.5rem' }}>
          Veena &amp; Gopal &bull; February 2027
        </p>

        <div className="coordinators-grid">
          <div className="coordinator-card">
            <strong>Bride&rsquo;s Family Coordinator</strong>
            Meera &amp; Raghavendra Rao
            <br />
            <a href="tel:+919845011223">+91 98450 11223</a> &bull;{' '}
            <a href="mailto:bride.family@veenagopal.example">bride.family@veenagopal.example</a>
          </div>
          <div className="coordinator-card">
            <strong>Groom&rsquo;s Family Coordinator</strong>
            Lakshmi &amp; Subramanian Iyer
            <br />
            <a href="tel:+919845044556">+91 98450 44556</a> &bull;{' '}
            <a href="mailto:groom.family@veenagopal.example">groom.family@veenagopal.example</a>
          </div>
        </div>

        <div style={{ marginTop: '2.2rem' }}>
          <button type="button" className="btn-outline-linen" onClick={onReplayEnvelope}>
            Replay Invitation Envelope
          </button>
        </div>
      </footer>
    </main>
  );
}
