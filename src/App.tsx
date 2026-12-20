/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import { Volume2, VolumeX } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';

import { SITE_CONTENT } from './data/siteContent';
import { OverlayScreen } from './components/OverlayScreen';
import { SejarahScreen } from './components/SejarahScreen';
import { Sticker } from './components/Sticker';
import { CountdownBox } from './components/CountdownBox';
import { RangeSlide } from './components/RangeSlide';
import { GameBalloons } from './components/GameBalloons';
import { GameCatchGifts } from './components/GameCatchGifts';
import { GameBirthdayQuiz } from './components/GameBirthdayQuiz';
import { GameBuildCake } from './components/GameBuildCake';
import { GameMemoryBirthday } from './components/GameMemoryBirthday';
import { LetterSlide } from './components/LetterSlide';

type Stage = 'overlay' | 'sejarah' | 'slides';

export default function App() {
  const [stage, setStage] = useState<Stage>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('autostart') === '1' ? 'slides' : 'overlay';
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealed, setRevealed] = useState<Record<number, boolean>>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('autostart') === '1' ? { 0: true } : ({} as Record<number, boolean>);
  });

  const [ranges, setRanges] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    SITE_CONTENT.rangeQuestions.forEach((q) => {
      initial[q.id] = 50;
    });
    return initial;
  });
  const [wishShort, setWishShort] = useState('');
  const [wishLong, setWishLong] = useState('');
  const [cakeSummary, setCakeSummary] = useState('');

  const swiperRef = useRef<SwiperInstance | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const musicWantedRef = useRef(false);
  const manualPauseRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  useEffect(() => {
    document.title = SITE_CONTENT.title;
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = true;
    audio.volume = 0.72;

    const clearResumeTimer = () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
        resumeTimerRef.current = null;
      }
    };

    const ensurePlaying = () => {
      if (!musicWantedRef.current || manualPauseRef.current) return;
      audio.loop = true;
      audio
        .play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => setIsMusicPlaying(false));
    };

    const handlePlay = () => setIsMusicPlaying(true);

    const handleEnded = () => {
      if (!musicWantedRef.current || manualPauseRef.current) {
        setIsMusicPlaying(false);
        return;
      }
      audio.currentTime = 0;
      ensurePlaying();
    };

    const handlePause = () => {
      setIsMusicPlaying(false);
      if (!musicWantedRef.current || manualPauseRef.current || audio.ended) return;
      clearResumeTimer();
      resumeTimerRef.current = window.setTimeout(() => {
        ensurePlaying();
      }, 180);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && musicWantedRef.current && !manualPauseRef.current && audio.paused) {
        ensurePlaying();
      }
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('pause', handlePause);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearResumeTimer();
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('pause', handlePause);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const startMusic = () => {
    const audio = audioRef.current;
    musicWantedRef.current = true;
    manualPauseRef.current = false;
    if (!audio) return;
    audio.loop = true;
    if (audio.ended) {
      audio.currentTime = 0;
    }
    audio
      .play()
      .then(() => setIsMusicPlaying(true))
      .catch(() => setIsMusicPlaying(false));
  };

  const handleToggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isMusicPlaying || (!audio.paused && musicWantedRef.current)) {
      musicWantedRef.current = false;
      manualPauseRef.current = true;
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
        resumeTimerRef.current = null;
      }
      audio.pause();
      setIsMusicPlaying(false);
    } else {
      startMusic();
    }
  };

  const handleStartOverlay = () => {
    startMusic();
    setStage('sejarah');
  };

  const handleFinishSejarah = () => {
    if (musicWantedRef.current && audioRef.current?.paused && !manualPauseRef.current) {
      startMusic();
    }
    setStage('slides');
    window.setTimeout(() => {
      setRevealed((prev) => ({ ...prev, 0: true }));
    }, 50);
  };

  const handleNextSlide = () => {
    swiperRef.current?.slideNext();
  };

  const handleSlideChange = (swiper: SwiperInstance) => {
    const idx = swiper.activeIndex;
    setActiveIndex(idx);
    window.setTimeout(() => {
      setRevealed((prev) => ({ ...prev, [idx]: true }));
    }, 50);
  };

  return (
    <>
      <audio
        ref={audioRef}
        id="bg-music"
        src={SITE_CONTENT.audioUrl}
        loop
        preload="auto"
        playsInline
      />

      {/* Background sengaja dikosongkan sementara sampai desain background custom siap */}
      <div className="site-bg-placeholder" aria-hidden="true" />

      <button
        type="button"
        className={`music-toggle-btn ${isMusicPlaying ? 'playing' : ''}`}
        onClick={handleToggleMusic}
        aria-label={isMusicPlaying ? 'Matikan musik ulang tahun' : 'Putar musik ulang tahun'}
        aria-pressed={isMusicPlaying}
      >
        {isMusicPlaying ? <Volume2 size={15} aria-hidden="true" /> : <VolumeX size={15} aria-hidden="true" />}
        <span>{isMusicPlaying ? 'Musik On' : 'Musik Off'}</span>
      </button>

      <div className="site-watermark">{SITE_CONTENT.watermark}</div>

      {stage === 'overlay' && <OverlayScreen onStart={handleStartOverlay} />}

      {stage === 'sejarah' && <SejarahScreen onContinue={handleFinishSejarah} />}

      <Swiper
        modules={[Pagination]}
        pagination={{ dynamicBullets: true }}
        allowTouchMove={false}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={handleSlideChange}
        className={`mySwiper ${stage !== 'slides' ? 'hide-pagination stage-hidden' : ''}`}
      >
        {/* Slide 1: Intro + Tanggal Lahir */}
        <SwiperSlide className="slide-intro">
          <div className="slide-card">
            <Sticker
              emoji={SITE_CONTENT.introSlide.stickerEmoji}
              alt="Selamat ulang tahun Nelisya"
              visible={!!revealed[0]}
            />
            <h1
              className={`slide-heading ${revealed[0] ? 'scale1' : 'scale0'}`}
              style={{ fontSize: '21px' }}
            >
              {SITE_CONTENT.introSlide.headlineLine1}
              <br />
              <span style={{ color: '#ffd166' }}>
                {SITE_CONTENT.introSlide.headlineLine2}
              </span>
            </h1>
            <p
              className={revealed[0] ? 'scale1' : 'scale0'}
              style={{
                margin: '12px 0 0 0',
                fontSize: '14.5px',
                lineHeight: 1.55,
                color: '#e2e8f0',
                textAlign: 'center',
              }}
            >
              <span className="milestone-row">
                <span>{SITE_CONTENT.birthPlace}, {SITE_CONTENT.birthDateDisplay}</span>
                <span aria-hidden="true">-</span>
                <span>{SITE_CONTENT.domicileCity}, {SITE_CONTENT.celebrationDateDisplay}</span>
              </span>
              {SITE_CONTENT.introSlide.subLine2 ? (
                <>
                  <br />
                  {SITE_CONTENT.introSlide.subLine2}
                </>
              ) : null}
            </p>
            <CountdownBox visible={!!revealed[0]} />
            <div className={`tombolLanjut ${revealed[0] ? 'scale1' : 'scale0'}`}>
              <button type="button" onClick={handleNextSlide}>
                {SITE_CONTENT.introSlide.nextLabel}
              </button>
            </div>
          </div>
        </SwiperSlide>

        {/* Slides 2-7: Pertanyaan Persentase Kakak-Adik */}
        {SITE_CONTENT.rangeQuestions.map((q, i) => {
          const slideIdx = i + 1;
          return (
            <SwiperSlide key={q.id}>
              <RangeSlide
                question={q}
                value={ranges[q.id] ?? 50}
                onChange={(val) => setRanges((prev) => ({ ...prev, [q.id]: val }))}
                onNext={handleNextSlide}
                visible={!!revealed[slideIdx]}
              />
            </SwiperSlide>
          );
        })}

        {/* Slide 8: Kolom Isian Hadiah Impian */}
        <SwiperSlide>
          <div className="slide-card">
            <Sticker
              emoji={SITE_CONTENT.textQuestion.stickerEmoji}
              alt="Hadiah impian"
              visible={!!revealed[7]}
            />
            <h2 className={`slide-heading ${revealed[7] ? 'scale1' : 'scale0'}`}>
              {SITE_CONTENT.textQuestion.prompt}
            </h2>
            <div style={{ marginTop: '18px' }} className={revealed[7] ? 'scale1' : 'scale0'}>
              <input
                type="text"
                className="slide-input-text"
                placeholder={SITE_CONTENT.textQuestion.placeholder}
                value={wishShort}
                aria-label={SITE_CONTENT.textQuestion.prompt}
                onChange={(e) => setWishShort(e.target.value)}
              />
            </div>
            <div className={`tombolLanjut ${revealed[7] ? 'scale1' : 'scale0'}`}>
              <button type="button" onClick={handleNextSlide}>
                Lanjut 👉🏻
              </button>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 9: Kolom Isian Doa & Harapan */}
        <SwiperSlide>
          <div className="slide-card">
            <Sticker
              emoji={SITE_CONTENT.textareaQuestion.stickerEmoji}
              alt="Doa dan harapan"
              visible={!!revealed[8]}
            />
            <h2 className={`slide-heading ${revealed[8] ? 'scale1' : 'scale0'}`}>
              {SITE_CONTENT.textareaQuestion.prompt}
            </h2>
            <div style={{ marginTop: '18px' }} className={revealed[8] ? 'scale1' : 'scale0'}>
              <textarea
                className="slide-textarea"
                rows={4}
                placeholder={SITE_CONTENT.textareaQuestion.placeholder}
                value={wishLong}
                aria-label={SITE_CONTENT.textareaQuestion.prompt}
                onChange={(e) => setWishLong(e.target.value)}
              />
            </div>
            <div className={`tombolLanjut ${revealed[8] ? 'scale1' : 'scale0'}`}>
              <button type="button" onClick={handleNextSlide}>
                Lanjut ke Game 1 👉🏻
              </button>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 10: Game 1 — Pecahkan Balon Ultah */}
        <SwiperSlide className="slide-game">
          <GameBalloons
            active={activeIndex === 9}
            visible={!!revealed[9]}
            onNext={handleNextSlide}
          />
        </SwiperSlide>

        {/* Slide 11: Game 2 — Tangkap Hadiah & Kue */}
        <SwiperSlide className="slide-game">
          <GameCatchGifts
            active={activeIndex === 10}
            visible={!!revealed[10]}
            onNext={handleNextSlide}
          />
        </SwiperSlide>

        {/* Slide 12: Game 3 — Kuis Seru Ulang Tahun */}
        <SwiperSlide className="slide-game">
          <GameBirthdayQuiz
            active={activeIndex === 11}
            visible={!!revealed[11]}
            onNext={handleNextSlide}
          />
        </SwiperSlide>

        {/* Slide 13: Game 4 — Hias Kue Ulang Tahun */}
        <SwiperSlide className="slide-game">
          <GameBuildCake
            visible={!!revealed[12]}
            onCakeSaved={(summary) => setCakeSummary(summary)}
            onNext={handleNextSlide}
          />
        </SwiperSlide>

        {/* Slide 14: Game 5 — Memori Ulang Tahun */}
        <SwiperSlide className="slide-game">
          <GameMemoryBirthday
            active={activeIndex === 13}
            onNext={handleNextSlide}
          />
        </SwiperSlide>

        {/* Slide 15: Surat Ulang Tahun dari Kakak */}
        <SwiperSlide className="slide-letter">
          <LetterSlide
            active={activeIndex === 14}
            visible={!!revealed[14]}
            answers={{ ranges, wishShort, wishLong, cakeSummary }}
          />
        </SwiperSlide>
      </Swiper>
    </>
  );
}
