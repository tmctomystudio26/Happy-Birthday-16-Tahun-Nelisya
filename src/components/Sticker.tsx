import React from 'react';

interface StickerProps {
  emoji: string;
  alt: string;
  visible?: boolean;
  className?: string;
}

export const Sticker: React.FC<StickerProps> = ({
  emoji,
  alt,
  visible = true,
  className = '',
}) => {
  return (
    <div className={`stiker ${visible ? 'scale1' : 'scale0'} ${className}`}>
      <span className="stiker-emoji-fallback" role="img" aria-label={alt}>
        {emoji}
      </span>
    </div>
  );
};
