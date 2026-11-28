import React, { useEffect, useState } from 'react';
import {
  FallingGoldPetals,
  RoyalCornerFloral,
  RoyalDiamondBrooch,
  RoyalMonogramSeal,
  RoyalTopCenterpiece,
} from './RoyalArtwork';
import '../styles/envelope.css';

export function EnvelopeHero({ onOpenComplete, onOpenStart }) {
  const [phase, setPhase] = useState('sealed'); // 'sealed' | 'unsealing' | 'opening' | 'revealed' | 'leaving'
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setEntered(true), 120);
    return () => window.clearTimeout(timer);
  }, []);

  const handleOpen = () => {
    if (phase !== 'sealed') return;

    onOpenStart?.();
    setPhase('unsealing');

    // Step 1: Seal glows and dissolves, flap begins to lift up in 3D
    window.setTimeout(() => {
      setPhase('opening');
    }, 450);

    // Step 2: Inner card slides smoothly upward
    window.setTimeout(() => {
      setPhase('revealed');
    }, 1250);

    // Step 3: Fade stage out into vertical website scroll
    window.setTimeout(() => {
      setPhase('leaving');
    }, 2400);

    window.setTimeout(() => {
      onOpenComplete?.();
    }, 3100);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpen();
    }
  };

  const isUnsealed = phase !== 'sealed';
  const isOpening = phase === 'opening' || phase === 'revealed' || phase === 'leaving';
  const isRevealed = phase === 'revealed' || phase === 'leaving';
  const isLeaving = phase === 'leaving';

  return (
    <section
      className={`envelope-stage royal-velvet-stage ${isLeaving ? 'is-leaving' : ''} ${entered ? 'has-entered' : ''}`}
      aria-label="Royal Wedding Invitation Envelope"
    >
      {/* 3D Falling Golden Rose Petals */}
      <FallingGoldPetals />

      {/* Outer Regal Gold Border Frame */}
      <div className="royal-outer-frame" aria-hidden="true">
        <div className="royal-frame-border" />
        <div className="royal-frame-inner-hairline" />

        {/* Diamond Brooch Dividers (Top & Bottom Center) */}
        <RoyalDiamondBrooch className="royal-brooch-top" />
        <RoyalDiamondBrooch className="royal-brooch-bottom" />

        {/* 4 Corner Ornate Gold & Ruby Floral Bouquets */}
        <RoyalCornerFloral className="royal-corner top-left" />
        <RoyalCornerFloral className="royal-corner top-right" flipX />
        <RoyalCornerFloral className="royal-corner bottom-left" flipY />
        <RoyalCornerFloral className="royal-corner bottom-right" flipX flipY />

        {/* Top Grand Centerpiece Floral Arch */}
        <RoyalTopCenterpiece className="royal-top-centerpiece" />
      </div>

      {/* Interactive Velvet Envelope Container */}
      <div
        className="envelope-interactive-area"
        role="button"
        tabIndex={0}
        onClick={handleOpen}
        onKeyDown={handleKeyDown}
        aria-label="Tap the royal seal to open Veena & Gopal's Wedding Invitation"
      >
        <div
          className={`royal-envelope-box ${isUnsealed ? 'is-unsealed' : ''} ${
            isOpening ? 'is-opening' : ''
          } ${isRevealed ? 'is-card-revealed' : ''}`}
        >
          {/* Inner Golden Bordered Invitation Card (Slides Up on Click) */}
          <div className="royal-inner-card">
            <div className="card-gold-inner-border">
              <span className="card-top-eyebrow">WEDDING</span>
              <h2 className="card-invitation-title">INVITATION</h2>
              <div className="card-gold-crest-line" />
              <p className="card-couple-preview">
                Veena <em>&amp;</em> Gopal
              </p>
              <p className="card-date-preview">February 14, 2027 &bull; Bengaluru</p>
            </div>
          </div>

          {/* Lower Envelope Body (Dark Velvet Maroon with Gold Trim) */}
          <div className="royal-envelope-body">
            <div className="body-triangular-left" />
            <div className="body-triangular-right" />
            <div className="body-triangular-bottom" />
          </div>

          {/* 3D Triangular Top Flap (Opens Upward to 180deg) */}
          <div className="royal-envelope-flap">
            <svg
              viewBox="0 0 520 280"
              preserveAspectRatio="none"
              className="royal-flap-svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="flapVelvetGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#4A0D0D" />
                  <stop offset="45%" stopColor="#300707" />
                  <stop offset="85%" stopColor="#220404" />
                  <stop offset="100%" stopColor="#150202" />
                </linearGradient>
                <linearGradient id="flapGoldTrim" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E5B959" />
                  <stop offset="50%" stopColor="#FFF2B2" />
                  <stop offset="100%" stopColor="#E5B959" />
                </linearGradient>
              </defs>

              {/* Exact Triangular Flap Silhouette */}
              <polygon
                points="0,0 520,0 260,265"
                fill="url(#flapVelvetGrad)"
                stroke="url(#flapGoldTrim)"
                strokeWidth="2.5"
              />
              {/* Inner Gold Hairline on Flap */}
              <polygon
                points="16,10 504,10 260,248"
                fill="none"
                stroke="#C6943E"
                strokeWidth="1"
                strokeOpacity="0.75"
              />
            </svg>
          </div>

          {/* Center Winged Royal Monogram Seal */}
          <div className="royal-seal-anchor">
            <RoyalMonogramSeal monogram="V & G" className="royal-seal-svg" />
          </div>
        </div>

        {/* Pulsing "Tap to Open" Prompt */}
        <div className={`royal-open-prompt ${isUnsealed ? 'is-hidden' : ''}`}>
          <div className="royal-prompt-content">
            <span className="prompt-sparkle" aria-hidden="true">✦</span>
            <span>Tap the golden seal to open</span>
            <span className="prompt-sparkle" aria-hidden="true">✦</span>
          </div>
        </div>
      </div>
    </section>
  );
}
