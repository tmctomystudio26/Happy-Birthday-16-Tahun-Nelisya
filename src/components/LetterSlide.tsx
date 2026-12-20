import React, { useEffect, useRef, useState } from 'react';
import Swal from 'sweetalert2';
import TypeIt from 'typeit';
import { SITE_CONTENT } from '../data/siteContent';
import { buildWhatsAppUrl, QuizAnswers } from '../utils/birthday';
import { Sticker } from './Sticker';

interface LetterSlideProps {
  active: boolean;
  visible: boolean;
  answers: QuizAnswers;
}

export const LetterSlide: React.FC<LetterSlideProps> = ({ active, visible, answers }) => {
  const letterRef = useRef<HTMLParagraphElement | null>(null);
  const typeItRef = useRef<TypeIt | null>(null);
  const startedRef = useRef(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    if (!active || startedRef.current) return;
    startedRef.current = true;

    const startTyping = () => {
      if (!letterRef.current) return;
      letterRef.current.innerHTML = '';
      const instance = new TypeIt(letterRef.current, {
        strings: [SITE_CONTENT.letterSlide.letterHtml],
        startDelay: 250,
        speed: 8,
        html: true,
        cursor: true,
        afterComplete: () => {
          if (letterRef.current) {
            letterRef.current.innerHTML = SITE_CONTENT.letterSlide.letterHtml;
          }
          setShowButton(true);
        },
      });
      typeItRef.current = instance;
      instance.go();
    };

    Swal.fire({
      html: SITE_CONTENT.letterSlide.popupHtml,
      showConfirmButton: false,
      timer: 2600,
      timerProgressBar: true,
      allowOutsideClick: false,
      width: 320,
    }).then(() => {
      startTyping();
    });

    return () => {
      if (typeItRef.current) {
        try {
          typeItRef.current.destroy();
        } catch {
          // ignore
        }
        typeItRef.current = null;
      }
    };
  }, [active]);

  const handleSkipTyping = () => {
    if (typeItRef.current) {
      try {
        typeItRef.current.destroy();
      } catch {
        // ignore
      }
      typeItRef.current = null;
    }
    if (letterRef.current) {
      letterRef.current.innerHTML = SITE_CONTENT.letterSlide.letterHtml;
    }
    setShowButton(true);
  };

  const handleWhatsApp = async () => {
    await Swal.fire({
      html: SITE_CONTENT.whatsappAlertHtml,
      allowOutsideClick: false,
      confirmButtonText: 'Buka WhatsApp',
    });
    window.location.href = buildWhatsAppUrl(answers);
  };

  return (
    <>
      <Sticker
        emoji={SITE_CONTENT.letterSlide.stickerEmoji}
        alt="Surat ulang tahun dari Kakak"
        visible={visible}
      />
      <div className="letter-scroll-hint">
        {SITE_CONTENT.letterSlide.scrollHint}
      </div>
      <div id="scroll-container" className="blocktext">
        <p
          ref={letterRef}
          id="teks13"
          style={{
            fontSize: '15.5px',
            textAlign: 'left',
            margin: 0,
            lineHeight: 1.75,
            color: '#f1f5f9',
          }}
        />
      </div>
      {!showButton && active && (
        <button
          type="button"
          className="sejarah-skip-btn letter-skip-btn"
          onClick={handleSkipTyping}
        >
          Tampilkan semua
        </button>
      )}
      <div id="Tombol" className={showButton ? 'show' : ''}>
        <button type="button" id="By" onClick={handleWhatsApp}>
          {SITE_CONTENT.letterSlide.whatsappButtonLabel}
        </button>
      </div>
    </>
  );
};
