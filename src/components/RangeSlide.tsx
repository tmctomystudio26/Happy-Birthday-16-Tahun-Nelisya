import React, { useEffect, useRef } from 'react';
import { RangeQuestion } from '../data/siteContent';
import { Sticker } from './Sticker';

interface RangeSlideProps {
  question: RangeQuestion;
  value: number;
  onChange: (val: number) => void;
  onNext: () => void;
  visible: boolean;
}

export const RangeSlide: React.FC<RangeSlideProps> = ({
  question,
  value,
  onChange,
  onNext,
  visible,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = inputRef.current;
    const lbl = labelRef.current;
    if (!el || !lbl) return;
    const width = el.offsetWidth || 240;
    const thumbPos = (value / 100) * (width - 22);
    lbl.style.left = `${thumbPos + 11}px`;
  }, [value, visible]);

  return (
    <div className="slide-card">
      <Sticker
        emoji={question.stickerEmoji}
        alt={question.boldWord}
        visible={visible}
      />
      <h2 className={`slide-heading ${visible ? 'scale1' : 'scale0'}`}>
        {question.labelPrefix}
        <span style={{ color: '#ffd166' }}>{question.boldWord}</span>
        {question.labelSuffix}
      </h2>
      <div
        className={visible ? 'scale1' : 'scale0'}
        style={{
          position: 'relative',
          display: 'inline-block',
          width: '240px',
          marginTop: '24px',
          marginBottom: '26px',
        }}
      >
        <input
          ref={inputRef}
          type="range"
          className="birthday-range"
          min={0}
          max={100}
          step={10}
          value={value}
          aria-label={`${question.labelPrefix}${question.boldWord}${question.labelSuffix}`}
          style={{ '--progress': `${value}%` } as React.CSSProperties}
          onChange={(e) => onChange(Number(e.target.value))}
        />
        <span
          ref={labelRef}
          style={{
            position: 'absolute',
            top: '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: '14px',
            fontWeight: 700,
            color: '#ffd166',
            pointerEvents: 'none',
            whiteSpace: 'nowrap',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {value}%
        </span>
      </div>
      <div className={`tombolLanjut ${visible ? 'scale1' : 'scale0'}`}>
        <button type="button" onClick={onNext}>
          Lanjut 👉🏻
        </button>
      </div>
    </div>
  );
};
