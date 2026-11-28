import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { EnvelopeHero } from './components/EnvelopeHero';
import { InvitationPage } from './components/InvitationPage';
import { ambientAudio } from './utils/ambientAudio';
import './styles/theme.css';

export default function App() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [envelopeMounted, setEnvelopeMounted] = useState(true);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  // Lock scroll while sealed envelope is active
  useEffect(() => {
    if (envelopeMounted && !envelopeOpen) {
      document.body.classList.add('envelope-locked');
    } else {
      document.body.classList.remove('envelope-locked');
    }
    return () => document.body.classList.remove('envelope-locked');
  }, [envelopeMounted, envelopeOpen]);

  const handleOpenStart = () => {
    ambientAudio.playOpenChime();
    ambientAudio.startAmbient();
    setIsMusicPlaying(true);
  };

  const handleOpenComplete = () => {
    setEnvelopeOpen(true);
    window.setTimeout(() => {
      setEnvelopeMounted(false);
    }, 400);
  };

  const handleReplayEnvelope = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setEnvelopeOpen(false);
    setEnvelopeMounted(true);
  };

  const handleToggleSound = () => {
    const playing = ambientAudio.toggle();
    setIsMusicPlaying(playing);
  };

  return (
    <>
      {/* Viewport-wide fine grain overlay */}
      <div className="paper-grain-overlay" aria-hidden="true" />

      {/* Floating ambient sound toggle */}
      <button
        type="button"
        className="audio-toggle"
        onClick={handleToggleSound}
        aria-pressed={isMusicPlaying}
        aria-label={isMusicPlaying ? 'Mute music' : 'Play ambient music'}
      >
        {isMusicPlaying ? <Volume2 size={14} strokeWidth={1.8} /> : <VolumeX size={14} strokeWidth={1.8} />}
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
