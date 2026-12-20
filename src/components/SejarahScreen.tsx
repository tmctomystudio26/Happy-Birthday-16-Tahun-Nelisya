import React, { useEffect, useRef, useState } from 'react';
import TypeIt from 'typeit';
import { SITE_CONTENT } from '../data/siteContent';

interface SejarahScreenProps {
  onContinue: () => void;
}

export const SejarahScreen: React.FC<SejarahScreenProps> = ({ onContinue }) => {
  const textRef = useRef<HTMLDivElement | null>(null);
  const typeItRef = useRef<TypeIt | null>(null);
  const [showButton, setShowButton] = useState(false);
  const [closing, setClosing] = useState(false);
  const [typedDone, setTypedDone] = useState(false);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    el.innerHTML = '';

    const timer = window.setTimeout(() => {
      if (!textRef.current) return;
      const instance = new TypeIt(textRef.current, {
        strings: [SITE_CONTENT.sejarah.html],
        startDelay: 250,
        speed: SITE_CONTENT.sejarah.speed,
        html: true,
        cursor: true,
        afterComplete: () => {
          setTypedDone(true);
          window.setTimeout(() => {
            setShowButton(true);
          }, 400);
        },
      });
      typeItRef.current = instance;
      instance.go();
    }, 200);

    return () => {
      window.clearTimeout(timer);
      if (typeItRef.current) {
        try {
          typeItRef.current.destroy();
        } catch {
          // ignore
        }
        typeItRef.current = null;
      }
    };
  }, []);

  const handleSkipTyping = () => {
    if (typeItRef.current) {
      try {
        typeItRef.current.destroy();
      } catch {
        // ignore
      }
      typeItRef.current = null;
    }
    if (textRef.current) {
      textRef.current.innerHTML = SITE_CONTENT.sejarah.html;
    }
    setTypedDone(true);
    setShowButton(true);
  };

  const handleContinue = () => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(() => {
      onContinue();
    }, 500);
  };

  return (
    <div id="sejarah-screen" className={closing ? 'closing' : ''}>
      <div className="sejarah-inner">
        <div className="sejarah-icon">{SITE_CONTENT.sejarah.icon}</div>
        <div className="sejarah-label">{SITE_CONTENT.sejarah.label}</div>
        <div className="sejarah-divider" />
        <div id="sejarah-teks" ref={textRef} />
        <div className="sejarah-divider" />

        {showButton ? (
          <div id="tombol-sejarah">
            <button type="button" onClick={handleContinue}>
              {SITE_CONTENT.sejarah.buttonText}
            </button>
          </div>
        ) : !typedDone ? (
          <button
            type="button"
            className="sejarah-skip-btn"
            onClick={handleSkipTyping}
          >
            Tampilkan semua
          </button>
        ) : null}
      </div>
    </div>
  );
};
