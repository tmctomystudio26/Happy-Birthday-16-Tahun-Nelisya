import React, { useEffect, useState } from 'react';
import { SITE_CONTENT } from '../data/siteContent';
import { calculateQuizScore } from '../utils/birthday';
import { Sticker } from './Sticker';

interface GameBirthdayQuizProps {
  active: boolean;
  visible: boolean;
  onNext: () => void;
}

export const GameBirthdayQuiz: React.FC<GameBirthdayQuizProps> = ({
  active,
  visible,
  onNext,
}) => {
  const questions = SITE_CONTENT.game3Quiz.questions;
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [currentPick, setCurrentPick] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const resetQuiz = () => {
    setStep(0);
    setSelected([]);
    setCurrentPick(null);
    setFinished(false);
  };

  useEffect(() => {
    if (active) {
      resetQuiz();
    }
  }, [active]);

  const currentQ = questions[step];
  const score = calculateQuizScore(
    selected,
    questions.map((q) => q.correctIndex)
  );

  const handleSelect = (idx: number) => {
    if (currentPick !== null || finished) return;
    setCurrentPick(idx);
    const updated = [...selected];
    updated[step] = idx;
    setSelected(updated);

    window.setTimeout(() => {
      if (step + 1 < questions.length) {
        setStep(step + 1);
        setCurrentPick(null);
      } else {
        setFinished(true);
      }
    }, 950);
  };

  return (
    <div className="game-box">
      <Sticker
        emoji={SITE_CONTENT.game3Quiz.stickerEmoji}
        alt="Kuis Ulang Tahun"
        visible={visible}
      />
      <div className="game-title">{SITE_CONTENT.game3Quiz.title}</div>
      <div className="game-sub">{SITE_CONTENT.game3Quiz.subtitle}</div>
      <div className="game-hud">
        <span>Soal: {finished ? questions.length : step + 1} / {questions.length}</span>
        <span>Skor: {score}</span>
      </div>

      {!finished ? (
        <>
          <div className="quiz-question">{currentQ.question}</div>
          <div className="quiz-options">
            {currentQ.options.map((opt, idx) => {
              let cls = 'quiz-opt-btn';
              if (currentPick !== null) {
                if (idx === currentQ.correctIndex) cls += ' correct';
                else if (idx === currentPick) cls += ' wrong';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  className={cls}
                  disabled={currentPick !== null}
                  onClick={() => handleSelect(idx)}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          <div className="quiz-feedback">
            {currentPick !== null ? currentQ.explanation : ''}
          </div>
        </>
      ) : (
        <div className="game-result" style={{ padding: '18px 0' }}>
          Kuis selesai! Nilaimu {score} / {questions.length} 🎉
          <br />
          <span style={{ color: '#e2e8f0', fontSize: '13px', fontWeight: 500 }}>
            {score >= 4 ? 'Mantap banget, adik paling keren!' : 'Seru banget! Yuk lanjut ke game berikutnya!'}
          </span>
        </div>
      )}

      {finished && (
        <button type="button" className="game-secondary-btn" onClick={resetQuiz}>
          Ulangi Kuis
        </button>
      )}

      <div className={`lanjut-btn ${finished ? 'show' : ''}`}>
        <button type="button" onClick={onNext}>
          {SITE_CONTENT.game3Quiz.nextLabel}
        </button>
      </div>
    </div>
  );
};
