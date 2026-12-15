import type { Food } from '../types';

interface ResultModalProps {
  food: Food;
  onClose: () => void;
  onSpinAgain: () => void;
}

export function ResultModal({ food, onClose, onSpinAgain }: ResultModalProps) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="result-modal" role="dialog" aria-modal="true" aria-labelledby="result-title">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Tutup hasil">×</button>
        <div className="result-food-emoji" aria-hidden="true">🍜</div>
        <p className="eyebrow">JENG JENG JENG...</p>
        <h2 id="result-title">Hari ini makan:</h2>
        <p className="result-name">{food.name}!</p>
        <p className="result-caption">Takdir semesta. Selamat makan yaa bray!</p>
        <div className="result-actions">
          <button className="spin-again-button" type="button" onClick={onSpinAgain}>⟳ Putar lagi</button>
          <button className="done-button" type="button" onClick={onClose}>Okeh gass! 🍴</button>
        </div>
      </section>
    </div>
  );
}
