import React, { useEffect, useRef, useState } from 'react';
import { SITE_CONTENT } from '../data/siteContent';
import { isBalloonGameWon } from '../utils/birthday';
import { Sticker } from './Sticker';

interface BalloonItem {
  id: number;
  x: number;
  y: number;
  color: string;
  speed: number;
  emoji: string;
}

interface PopEffect {
  id: number;
  x: number;
  y: number;
}

interface GameBalloonsProps {
  active: boolean;
  visible: boolean;
  onNext: () => void;
}

const BALLOON_ICONS = ['🎉', '⭐', '🎂', '✨', '🎁'];

export const GameBalloons: React.FC<GameBalloonsProps> = ({ active, visible, onNext }) => {
  const { targetPops, durationSeconds, colors } = SITE_CONTENT.game1Balloons;
  const [balloons, setBalloons] = useState<BalloonItem[]>([]);
  const [pops, setPops] = useState<PopEffect[]>([]);
  const [popped, setPopped] = useState(0);
  const [timeLeft, setTimeLeft] = useState(durationSeconds);
  const [playing, setPlaying] = useState(false);
  const nextIdRef = useRef(1);

  const won = isBalloonGameWon(popped, targetPops);
  const lost = !won && timeLeft <= 0 && !playing;

  const startGame = () => {
    setPopped(0);
    setTimeLeft(durationSeconds);
    setPops([]);
    const initial: BalloonItem[] = Array.from({ length: 4 }, (_, i) => ({
      id: nextIdRef.current++,
      x: 15 + i * 22,
      y: 30 + (i % 2) * 35,
      color: colors[i % colors.length],
      speed: 0.7 + (i % 3) * 0.25,
      emoji: BALLOON_ICONS[i % BALLOON_ICONS.length],
    }));
    setBalloons(initial);
    setPlaying(true);
  };

  useEffect(() => {
    if (active) {
      startGame();
    } else {
      setPlaying(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  useEffect(() => {
    if (!playing || won) return;
    const tick = window.setInterval(() => {
      setBalloons((prev) => {
        const moved = prev
          .map((b) => ({ ...b, y: b.y - b.speed * 2.2 }))
          .filter((b) => b.y > -18);
        if (moved.length < 5) {
          const id = nextIdRef.current++;
          moved.push({
            id,
            x: 12 + Math.random() * 76,
            y: 108,
            color: colors[id % colors.length],
            speed: 0.75 + Math.random() * 0.65,
            emoji: BALLOON_ICONS[id % BALLOON_ICONS.length],
          });
        }
        return moved;
      });
    }, 60);
    return () => window.clearInterval(tick);
  }, [playing, won, colors]);

  useEffect(() => {
    if (!playing || won) return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPlaying(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playing, won]);

  const handlePop = (balloon: BalloonItem) => {
    if (!playing || won) return;
    setBalloons((prev) => prev.filter((b) => b.id !== balloon.id));
    setPops((prev) => [...prev, { id: balloon.id, x: balloon.x, y: balloon.y }]);
    window.setTimeout(() => {
      setPops((prev) => prev.filter((p) => p.id !== balloon.id));
    }, 550);

    setPopped((prev) => {
      const next = Math.min(prev + 1, targetPops);
      if (isBalloonGameWon(next, targetPops)) {
        setPlaying(false);
      }
      return next;
    });
  };

  return (
    <div className="game-box">
      <Sticker
        emoji={SITE_CONTENT.game1Balloons.stickerEmoji}
        alt="Pecahkan Balon"
        visible={visible}
      />
      <div className="game-title">{SITE_CONTENT.game1Balloons.title}</div>
      <div className="game-sub">{SITE_CONTENT.game1Balloons.subtitle}</div>
      <div className="game-hud">
        <span>Balon: {popped} / {targetPops}</span>
        <span>Waktu: {timeLeft} dtk</span>
      </div>

      <div className="balloon-arena" data-testid="balloon-arena">
        {balloons.map((b) => (
          <button
            key={b.id}
            type="button"
            className="balloon-btn"
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              backgroundColor: b.color,
            }}
            aria-label={`Pecahkan balon ${b.id}`}
            onClick={() => handlePop(b)}
          >
            {b.emoji}
          </button>
        ))}
        {pops.map((p) => (
          <span
            key={p.id}
            className="pop-burst"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            +1
          </span>
        ))}
      </div>

      <div className="game-result">
        {won
          ? 'Keren banget, Nelisya! Semua balon berhasil dipecahkan! 🎉'
          : lost
            ? 'Waktunya habis! Yuk coba pecahkan balon lagi!'
            : ''}
      </div>

      {(lost || won) && (
        <button type="button" className="game-secondary-btn" onClick={startGame}>
          Main Lagi
        </button>
      )}

      <div className={`lanjut-btn ${won ? 'show' : ''}`}>
        <button type="button" onClick={onNext}>
          {SITE_CONTENT.game1Balloons.nextLabel}
        </button>
      </div>
    </div>
  );
};
