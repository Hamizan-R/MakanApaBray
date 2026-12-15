import type { CSSProperties, TransitionEvent } from 'react';
import type { Food } from '../types';
import { WHEEL_COLORS } from '../data/foods';

interface SpinWheelProps {
  foods: Food[];
  rotation: number;
  isSpinning: boolean;
  onSpin: () => void;
  onTransitionEnd: (event: TransitionEvent<HTMLDivElement>) => void;
}

export function SpinWheel({ foods, rotation, isSpinning, onSpin, onTransitionEnd }: SpinWheelProps) {
  const slice = foods.length > 0 ? 360 / foods.length : 360;
  const background = foods.length > 0
    ? `conic-gradient(${foods.map((_, index) => `${WHEEL_COLORS[index % WHEEL_COLORS.length]} ${index * slice}deg ${(index + 1) * slice}deg`).join(', ')})`
    : 'conic-gradient(#f5d8bd 0deg 90deg, #fbe9d8 90deg 180deg, #f5d8bd 180deg 270deg, #fbe9d8 270deg 360deg)';

  return (
    <section className="wheel-panel" aria-label="Roda pemilih makanan">
      <div className="wheel-stage">
        <div className="wheel-pointer" aria-hidden="true"><span>▼</span></div>
        <div
          className={`wheel-graphic${isSpinning ? ' is-spinning' : ''}`}
          style={{ background, transform: `rotate(${rotation}deg)` } as CSSProperties}
          onTransitionEnd={onTransitionEnd}
          role="img"
          aria-label={`Roda berisi ${foods.length} pilihan makanan`}
        >
          {foods.length > 0 ? foods.map((food, index) => {
            const angle = (index + 0.5) * slice;
            const radians = (angle * Math.PI) / 180;
            const x = 50 + Math.sin(radians) * 32;
            const y = 50 - Math.cos(radians) * 32;
            const labelStyle: CSSProperties = {
              left: `${x}%`,
              top: `${y}%`,
              transform: `translate(-50%, -50%) rotate(${-rotation}deg)`,
            };
            return (
              <span className="wheel-label" style={labelStyle} key={food.id}>
                {food.name}
              </span>
            );
          }) : (
            <span className="wheel-empty-label">Tambah makanan dulu woi!</span>
          )}
          <div className="wheel-center" aria-hidden="true">
            <span>🍽️</span>
            <small>MAKAN</small>
          </div>
        </div>
      </div>
      <button className="spin-button" type="button" onClick={onSpin} disabled={isSpinning || foods.length < 2}>
        <span className="spin-icon" aria-hidden="true">⟳</span>
        {isSpinning ? 'LAGI MUTER...' : 'SPIN SEKARANG!'}
      </button>
      <p className="wheel-hint">
        {foods.length < 2 ? 'Tambahkan minimal 2 makanan untuk mulai.' : 'Bismillah dulu'}
      </p>
    </section>
  );
}
