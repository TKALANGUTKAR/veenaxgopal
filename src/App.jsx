import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Volume2, VolumeX } from 'lucide-react';
import { EnvelopeHero } from './components/EnvelopeHero';
import { InvitationPage } from './components/InvitationPage';
import { ambientAudio } from './utils/ambientAudio';
import './styles/theme.css';

const NAV_ITEMS = [
  { id: 'invitation-top', label: 'Invitation' },
  { id: 'our-story', label: 'Our Story' },
  { id: 'celebrations', label: 'Events' },
  { id: 'travel', label: 'Venue' },
  { id: 'rsvp', label: 'R.S.V.P.', cta: true },
];

export default function App() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [envelopeMounted, setEnvelopeMounted] = useState(true);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lenisRef = useRef(null);

  // Lock scroll while sealed envelope is active
  useEffect(() => {
    if (envelopeMounted && !envelopeOpen) {
      document.body.classList.add('envelope-locked');
    } else {
      document.body.classList.remove('envelope-locked');
    }
    return () => document.body.classList.remove('envelope-locked');
  }, [envelopeMounted, envelopeOpen]);

  // Smooth Lenis scrolling + scroll progress thread once invitation is revealed
  useEffect(() => {
    if (!envelopeOpen) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)));
      }
    };

    lenis.on('scroll', updateProgress);
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateProgress);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [envelopeOpen]);

  const scrollToSection = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -32 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenStart = () => {
    ambientAudio.playOpenChime();
    ambientAudio.startAmbient();
    setIsMusicPlaying(true);
  };

  const handleOpenComplete = () => {
    setEnvelopeOpen(true);
    window.setTimeout(() => {
      setEnvelopeMounted(false);
    }, 300);
  };

  const handleReplayEnvelope = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setScrollProgress(0);
    setEnvelopeOpen(false);
    setEnvelopeMounted(true);
  };

  const handleToggleSound = () => {
    const playing = ambientAudio.toggle();
    setIsMusicPlaying(playing);
  };

  return (
    <>
      {/* Viewport-wide fine linen / cotton paper texture & soft edge vignette */}
      <div className="paper-grain-overlay" aria-hidden="true" />
      <div className="paper-vignette" aria-hidden="true" />

      {/* Top champagne-sage scroll progress thread */}
      {envelopeOpen && (
        <div className="scroll-progress-track" aria-hidden="true">
          <div
            className="scroll-progress-fill"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      )}

      {/* Floating translucent navigation once invitation is revealed */}
      <nav
        className={`floating-nav ${envelopeOpen ? 'is-visible' : ''}`}
        aria-label="Invitation sections"
      >
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`floating-nav-link ${item.cta ? 'cta' : ''}`}
            onClick={() => scrollToSection(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Top-corner ambient instrumental toggle */}
      <button
        type="button"
        className="audio-toggle"
        onClick={handleToggleSound}
        aria-pressed={isMusicPlaying}
        aria-label={isMusicPlaying ? 'Mute ambient music' : 'Play ambient music'}
      >
        {isMusicPlaying ? <Volume2 size={14} strokeWidth={1.7} /> : <VolumeX size={14} strokeWidth={1.7} />}
        <span className={`audio-bars ${isMusicPlaying ? 'playing' : ''}`} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span>{isMusicPlaying ? 'Sound On' : 'Sound Off'}</span>
      </button>

      {envelopeMounted && (
        <EnvelopeHero
          onOpenStart={handleOpenStart}
          onOpenComplete={handleOpenComplete}
        />
      )}

      <InvitationPage
        isRevealed={envelopeOpen}
        onReplayEnvelope={handleReplayEnvelope}
      />
    </>
  );
}
