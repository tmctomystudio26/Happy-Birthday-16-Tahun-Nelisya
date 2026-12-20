import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SITE_CONTENT } from '../data/siteContent';
import { buildMemoryDeck, MemoryCard } from '../utils/birthday';

interface GameMemoryBirthdayProps {
  active: boolean;
  onNext: () => void;
}

export const GameMemoryBirthday: React.FC<GameMemoryBirthdayProps> = ({
  active,
  onNext,
}) => {
  const { pairs } = SITE_CONTENT.game5Memory;
  const totalPairs = pairs.length;
  const [cards, setCards] = useState<MemoryCard[]>(() => buildMemoryDeck(pairs));
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [matchedKeys, setMatchedKeys] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const resetGame = useCallback(() => {
    clearTimer();
    setCards(buildMemoryDeck(pairs));
    setFlippedIds([]);
    setMatchedKeys([]);
    setMoves(0);
    setLocked(false);
  }, [pairs]);

  useEffect(() => {
    if (active) {
      resetGame();
    } else {
      clearTimer();
    }
    return clearTimer;
  }, [active, resetGame]);

  const won = matchedKeys.length === totalPairs;

  const handleFlip = (card: MemoryCard) => {
    if (locked || won) return;
    if (flippedIds.includes(card.id) || matchedKeys.includes(card.pairKey)) return;

    const nextFlipped = [...flippedIds, card.id];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length < 2) return;

    setMoves((prev) => prev + 1);
    const first = cards.find((c) => c.id === nextFlipped[0]);
    if (!first) return;

    if (first.pairKey === card.pairKey) {
      setMatchedKeys((prev) => [...prev, card.pairKey]);
      setFlippedIds([]);
    } else {
      setLocked(true);
      clearTimer();
      timerRef.current = window.setTimeout(() => {
        setFlippedIds([]);
        setLocked(false);
      }, 650);
    }
  };

  return (
    <div className="game-box game-box-memory">
      <div className="game-title">
        {SITE_CONTENT.game5Memory.stickerEmoji} {SITE_CONTENT.game5Memory.title}
      </div>
      <div className="game-sub">{SITE_CONTENT.game5Memory.subtitle}</div>
      <div className="game-hud">
        <span>Cocok: {matchedKeys.length} / {totalPairs}</span>
        <span>Langkah: {moves}</span>
      </div>

      <div className="memory-grid" data-testid="memory-grid">
        {cards.map((card) => {
          const isMatched = matchedKeys.includes(card.pairKey);
          const isFlipped = isMatched || flippedIds.includes(card.id);
          return (
            <button
              key={card.id}
              type="button"
              className={`memory-card ${isFlipped ? 'flipped' : ''} ${isMatched ? 'matched' : ''}`}
              aria-label={isFlipped ? `Kartu ${card.label}` : `Buka kartu memori ${card.id + 1}`}
              aria-pressed={isFlipped}
              disabled={isMatched}
              onClick={() => handleFlip(card)}
            >
              {isFlipped ? (
                <span className="memory-emoji" aria-hidden="true">{card.emoji}</span>
              ) : (
                <span className="memory-back" aria-hidden="true">?</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="game-result">
        {won
          ? `Keren, Nelisya! Semua pasangan ketemu dalam ${moves} langkah! 🎉`
          : 'Ketuk 2 kartu untuk mencari pasangan yang sama!'}
      </div>

      {won && (
        <button type="button" className="game-secondary-btn" onClick={resetGame}>
          Main Lagi
        </button>
      )}

      <div className={`lanjut-btn ${won ? 'show' : ''}`}>
        <button type="button" onClick={onNext}>
          {SITE_CONTENT.game5Memory.nextLabel}
        </button>
      </div>
    </div>
  );
};
