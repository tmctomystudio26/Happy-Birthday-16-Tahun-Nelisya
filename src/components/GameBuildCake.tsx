import React, { useState } from 'react';
import { SITE_CONTENT } from '../data/siteContent';

interface GameBuildCakeProps {
  visible: boolean;
  onCakeSaved: (summary: string) => void;
  onNext: () => void;
}

export const GameBuildCake: React.FC<GameBuildCakeProps> = ({
  visible,
  onCakeSaved,
  onNext,
}) => {
  const { flavors, frostings, toppings, toppers } = SITE_CONTENT.game4Cake;
  const [flavorId, setFlavorId] = useState(flavors[0].id);
  const [frostingId, setFrostingId] = useState(frostings[0].id);
  const [selectedToppings, setSelectedToppings] = useState<string[]>(['stroberi', 'bintang']);
  const [topper, setTopper] = useState(toppers[1]);
  const [saved, setSaved] = useState(false);

  const activeFlavor = flavors.find((f) => f.id === flavorId) ?? flavors[0];
  const activeFrosting = frostings.find((f) => f.id === frostingId) ?? frostings[0];

  const toggleTopping = (id: string) => {
    setSaved(false);
    setSelectedToppings((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSaveCake = () => {
    const toppingNames = toppings
      .filter((t) => selectedToppings.includes(t.id))
      .map((t) => t.label)
      .join(', ');
    const summary = `${activeFlavor.label} + ${activeFrosting.label} (${topper})${
      toppingNames ? ` · Topping: ${toppingNames}` : ''
    }`;
    onCakeSaved(summary);
    setSaved(true);
  };

  return (
    <div className="game-box" style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.5s ease' }}>
      <div className="game-title">{SITE_CONTENT.game4Cake.title}</div>
      <div className="game-sub" style={{ marginBottom: '8px' }}>{SITE_CONTENT.game4Cake.subtitle}</div>

      <div className="cake-stage" data-testid="cake-preview">
        <div className="cake-topper-label">{topper}</div>
        <div className="cake-toppings-row">
          {toppings
            .filter((t) => selectedToppings.includes(t.id))
            .map((t) => (
              <span key={t.id}>{t.emoji}</span>
            ))}
        </div>
        <div
          className="cake-tier-top"
          style={{ backgroundColor: activeFlavor.color, borderTopColor: activeFrosting.color }}
        />
        <div
          className="cake-tier-bottom"
          style={{ backgroundColor: activeFlavor.color, borderTopColor: activeFrosting.color }}
        />
        <div className="cake-plate-bar" />
      </div>

      <div className="cake-section-lbl">Rasa Kue</div>
      <div className="cake-chip-row">
        {flavors.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`cake-opt-btn ${flavorId === f.id ? 'selected' : ''}`}
            onClick={() => {
              setFlavorId(f.id);
              setSaved(false);
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="cake-section-lbl">Krim Lapisan</div>
      <div className="cake-chip-row">
        {frostings.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`cake-opt-btn ${frostingId === f.id ? 'selected' : ''}`}
            onClick={() => {
              setFrostingId(f.id);
              setSaved(false);
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="cake-section-lbl">Topping</div>
      <div className="cake-chip-row">
        {toppings.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`cake-opt-btn ${selectedToppings.includes(t.id) ? 'selected' : ''}`}
            onClick={() => toggleTopping(t.id)}
          >
            {t.emoji} {t.label}
          </button>
        ))}
      </div>

      <div className="cake-section-lbl">Tulisan Atas</div>
      <div className="cake-chip-row">
        {toppers.map((tp) => (
          <button
            key={tp}
            type="button"
            className={`cake-opt-btn ${topper === tp ? 'selected' : ''}`}
            onClick={() => {
              setTopper(tp);
              setSaved(false);
            }}
          >
            {tp}
          </button>
        ))}
      </div>

      <div style={{ marginTop: '12px' }}>
        <button type="button" className="primary-action-btn" onClick={handleSaveCake}>
          Selesai Hias Kue 🎉
        </button>
      </div>

      <div className="game-result">
        {saved ? `Kue "${activeFlavor.label}" untuk Nelisya siap disajikan! 🎂` : ''}
      </div>

      <div className={`lanjut-btn ${saved ? 'show' : ''}`}>
        <button type="button" onClick={onNext}>
          {SITE_CONTENT.game4Cake.nextLabel}
        </button>
      </div>
    </div>
  );
};
