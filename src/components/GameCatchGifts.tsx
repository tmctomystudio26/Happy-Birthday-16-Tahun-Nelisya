import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SITE_CONTENT } from '../data/siteContent';
import { resolveCatchEvent } from '../utils/birthday';
import { Sticker } from './Sticker';

interface FallingItem {
  id: number;
  x: number;
  y: number;
  emoji: string;
  isBad: boolean;
  speed: number;
}

interface GameCatchGiftsProps {
  active: boolean;
  visible: boolean;
  onNext: () => void;
}

export const GameCatchGifts: React.FC<GameCatchGiftsProps> = ({ active, visible, onNext }) => {
  const { targetScore, goodItems, badItem } = SITE_CONTENT.game2Catch;
  const [basketX, setBasketX] = useState(50);
  const [items, setItems] = useState<FallingItem[]>([]);
  const [score, setScore] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const basketXRef = useRef(50);
  const nextIdRef = useRef(1);
  const arenaRef = useRef<HTMLDivElement | null>(null);

  const won = score >= targetScore;

  useEffect(() => {
    basketXRef.current = basketX;
  }, [basketX]);

  const startGame = useCallback(() => {
    setScore(0);
    setBasketX(50);
    basketXRef.current = 50;
    setItems([]);
    setStatusMsg('');
    setPlaying(true);
  }, []);

  useEffect(() => {
    if (active) {
      startGame();
    } else {
      setPlaying(false);
    }
  }, [active, startGame]);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        setBasketX((prev) => Math.max(12, prev - 10));
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        setBasketX((prev) => Math.min(88, prev + 10));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active]);

  useEffect(() => {
    if (!playing || won) return;
    let spawnTick = 0;

    const loop = window.setInterval(() => {
      spawnTick++;
      setItems((prev) => {
        const next: FallingItem[] = [];
        for (const item of prev) {
          const newY = item.y + item.speed;
          const caught =
            newY >= 80 &&
            newY <= 95 &&
            Math.abs(item.x - basketXRef.current) <= 15;

          if (caught) {
            setScore((curr) => {
              const res = resolveCatchEvent(curr, item.isBad, targetScore);
              setStatusMsg(item.isBad ? 'Aduh kena bom! -1 poin' : `Dapat ${item.emoji}! +1 poin`);
              if (res.won) {
                setPlaying(false);
              }
              return res.score;
            });
            continue;
          }

          if (newY < 108) {
            next.push({ ...item, y: newY });
          }
        }

        if (spawnTick % 12 === 0 && next.length < 6) {
          const isBad = Math.random() < 0.22;
          const id = nextIdRef.current++;
          next.push({
            id,
            x: 12 + Math.random() * 76,
            y: -6,
            emoji: isBad ? badItem : goodItems[id % goodItems.length],
            isBad,
            speed: 3.4 + Math.random() * 1.4,
          });
        }

        return next;
      });
    }, 65);

    return () => window.clearInterval(loop);
  }, [playing, won, badItem, goodItems, targetScore]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!arenaRef.current) return;
    const rect = arenaRef.current.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    setBasketX(Math.max(12, Math.min(88, pct)));
  };

  return (
    <div className="game-box">
      <Sticker
        emoji={SITE_CONTENT.game2Catch.stickerEmoji}
        alt="Tangkap Hadiah"
        visible={visible}
      />
      <div className="game-title">{SITE_CONTENT.game2Catch.title}</div>
      <div className="game-sub">{SITE_CONTENT.game2Catch.subtitle}</div>
      <div className="game-hud">
        <span>Skor: {score} / {targetScore}</span>
        <span>{statusMsg || 'Siap tangkap!'}</span>
      </div>

      <div
        ref={arenaRef}
        className="catch-arena"
        onPointerMove={handlePointerMove}
        data-testid="catch-arena"
      >
        {items.map((item) => (
          <div
            key={item.id}
            className="catch-item"
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
          >
            {item.emoji}
          </div>
        ))}
        <div
          className="catch-basket"
          style={{ left: `${basketX}%` }}
          aria-label="Keranjang hadiah"
        >
          🧺
        </div>
      </div>

      <div className="catch-controls">
        <button
          type="button"
          className="catch-ctrl-btn"
          aria-label="Geser kiri"
          onClick={() => setBasketX((prev) => Math.max(12, prev - 14))}
        >
          ◀
        </button>
        <button
          type="button"
          className="catch-ctrl-btn"
          aria-label="Geser kanan"
          onClick={() => setBasketX((prev) => Math.min(88, prev + 14))}
        >
          ▶
        </button>
      </div>

      <div className="game-result">
        {won ? 'Hebat! Semua hadiah ulang tahun berhasil ditangkap! 🎁' : ''}
      </div>

      {won && (
        <button type="button" className="game-secondary-btn" onClick={startGame}>
          Main Lagi
        </button>
      )}

      <div className={`lanjut-btn ${won ? 'show' : ''}`}>
        <button type="button" onClick={onNext}>
          {SITE_CONTENT.game2Catch.nextLabel}
        </button>
      </div>
    </div>
  );
};
