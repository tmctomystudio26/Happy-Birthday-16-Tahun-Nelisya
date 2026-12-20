import React from 'react';
import { SITE_CONTENT } from '../data/siteContent';

interface OverlayScreenProps {
  onStart: () => void;
}

export const OverlayScreen: React.FC<OverlayScreenProps> = ({ onStart }) => {
  return (
    <div className="overlay">
      <div className="overlay-card">
        <div className="overlay-kicker">
          Ulang Tahun ke-{SITE_CONTENT.age}
          <div className="milestone-row overlay-milestone">
            <span>{SITE_CONTENT.birthPlace}, {SITE_CONTENT.birthDateDisplay}</span>
            <span aria-hidden="true">-</span>
            <span>{SITE_CONTENT.domicileCity}, {SITE_CONTENT.celebrationDateDisplay}</span>
          </div>
        </div>
        <h1 className="overlay-title">
          Selamat Ulang Tahun
          <br />
          <span className="overlay-nowrap">ke-{SITE_CONTENT.age}, {SITE_CONTENT.celebrantShortName}! 🎉</span>
        </h1>
        <button
          type="button"
          className="gift-open-btn"
          onClick={onStart}
          aria-label="Buka kado ulang tahun Nelisya"
        >
          🎁
        </button>
        <p className="overlay-hint">
          Ketuk kado untuk membuka kejutan &amp;&nbsp;<span className="overlay-nowrap">musik! 🎁</span>
        </p>
      </div>
    </div>
  );
};
