import { useEffect, useState, type TransitionEvent } from 'react';
import { FoodInput } from './components/FoodInput';
import { FoodList } from './components/FoodList';
import { Header } from './components/Header';
import { ResultModal } from './components/ResultModal';
import { SpinWheel } from './components/SpinWheel';
import { DEFAULT_FOODS } from './data/foods';
import type { Food } from './types';
import './index.css';

const STORAGE_KEY = 'makanapabray-foods-v1';
const MAX_FOODS = 12;

function loadFoods(): Food[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return DEFAULT_FOODS.map((food) => ({ ...food }));
    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return DEFAULT_FOODS.map((food) => ({ ...food }));
    return parsed.filter((item): item is Food =>
      typeof item === 'object' && item !== null &&
      typeof (item as Food).id === 'string' && typeof (item as Food).name === 'string'
    ).slice(0, MAX_FOODS);
  } catch {
    return DEFAULT_FOODS.map((food) => ({ ...food }));
  }
}

function createFoodId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `makanan-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export default function App() {
  const [foods, setFoods] = useState<Food[]>(loadFoods);
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [pendingWinner, setPendingWinner] = useState<Food | null>(null);
  const [winner, setWinner] = useState<Food | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(foods));
  }, [foods]);

  function showMessage(text: string) {
    setMessage(text);
    window.setTimeout(() => setMessage((current) => current === text ? '' : current), 2800);
  }

  function addFood(name: string) {
    const cleanName = name.trim().replace(/\s+/g, ' ');
    if (!cleanName) return;
    if (foods.length >= MAX_FOODS) {
      showMessage(`Maksimal ${MAX_FOODS} pilihan makanan, bray!`);
      return;
    }
    if (foods.some((food) => food.name.toLocaleLowerCase('id-ID') === cleanName.toLocaleLowerCase('id-ID'))) {
      showMessage('Makanan itu sudah ada di daftar bray');
      return;
    }
    setFoods((current) => [...current, { id: createFoodId(), name: cleanName }]);
    showMessage(`${cleanName} berhasil ditambahkan!`);
  }

  function removeFood(id: string) {
    setFoods((current) => current.filter((food) => food.id !== id));
  }

  function restoreFoods() {
    setFoods(DEFAULT_FOODS.map((food) => ({ ...food })));
    setWinner(null);
    showMessage('Daftar contoh makanan sudah dikembalikan.');
  }

  function spinWheel() {
    if (isSpinning || foods.length < 2) return;
    const selectedIndex = Math.floor(Math.random() * foods.length);
    const selectedFood = foods[selectedIndex];
    const slice = 360 / foods.length;
    const selectedCenter = (selectedIndex + 0.5) * slice;
    const currentAngle = ((rotation % 360) + 360) % 360;
    const alignment = (360 - selectedCenter - currentAngle + 360) % 360;
    const fullTurns = 360 * (5 + Math.floor(Math.random() * 3));

    setWinner(null);
    setPendingWinner(selectedFood);
    setIsSpinning(true);
    setRotation((current) => current + fullTurns + alignment);
  }

  function handleWheelTransition(event: TransitionEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || !isSpinning) return;
    if (pendingWinner) setWinner(pendingWinner);
    setPendingWinner(null);
    setIsSpinning(false);
  }

  function spinAgain() {
    setWinner(null);
    window.setTimeout(spinWheel, 40);
  }

  return (
    <div className="app-shell" id="beranda">
      <Header foodCount={foods.length} onReset={restoreFoods} />

      <main className="main-content">
        <section className="hero-section">
          <div className="hero-copy">
            <div className="hero-kicker">SOLUSI BUAT YANG LAPAR TAPI BINGUNG NICH</div>
            <h1>Bingung mau makan<br /><span>apa bray?</span></h1>
            <p>Masukkan semua makanan yang kamu pengen, putar rodanya, dan biarkan semesta yang menentukan menu hari ini.</p>
          </div>
          <div className="hero-doodle" aria-hidden="true">
            <span className="doodle-bowl">🍜</span>
          </div>
        </section>

        <div className="content-grid">
          <div className="left-column">
            <SpinWheel
              foods={foods}
              rotation={rotation}
              isSpinning={isSpinning}
              onSpin={spinWheel}
              onTransitionEnd={handleWheelTransition}
            />
            <div className="tip-card">
              <p>Masukkan minimal 2 makanan biar roda bisa menentukan pilihanmu. Maksimal 12 menu yahh!</p>
            </div>
          </div>

          <div className="right-column">
            <FoodInput onAdd={addFood} foodCount={foods.length} maxFoods={MAX_FOODS} disabled={isSpinning} />
            <FoodList foods={foods} onRemove={removeFood} onRestore={restoreFoods} disabled={isSpinning} />
          </div>
        </div>

        <footer className="footer">
          <span>Dibuat dengan sepenuh hati dan rasa lapar</span>
          <span>© 2026 MakanApaBray</span>
        </footer>
      </main>

      {message && <div className="toast-message" role="status">{message}</div>}
      {winner && <ResultModal food={winner} onClose={() => setWinner(null)} onSpinAgain={spinAgain} />}
    </div>
  );
}
