import { useState, type FormEvent } from 'react';

interface FoodInputProps {
  onAdd: (name: string) => void;
  foodCount: number;
  maxFoods: number;
  disabled?: boolean;
}

export function FoodInput({ onAdd, foodCount, maxFoods, disabled = false }: FoodInputProps) {
  const [name, setName] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return;
    onAdd(cleanName);
    setName('');
  }

  return (
    <section className="panel add-panel" aria-labelledby="add-heading">
      <div className="section-heading">
        <div>
          <p className="eyebrow">DAFTAR PILIHAN</p>
          <h2 id="add-heading">Masukin makananmu</h2>
        </div>
        <span className="heading-emoji" aria-hidden="true">🥢</span>
      </div>
      <form className="add-form" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="food-name">Nama makanan</label>
        <input
          id="food-name"
          type="text"
          maxLength={24}
          placeholder="Contoh: Nasi Padang..."
          value={name}
          onChange={(event) => setName(event.target.value)}
          disabled={disabled || foodCount >= maxFoods}
        />
        <button
          className="add-button"
          type="submit"
          disabled={disabled || foodCount >= maxFoods || !name.trim()}
          aria-label="Tambahkan makanan"
        >
          <span aria-hidden="true">＋</span> Tambah
        </button>
      </form>
      <div className="input-meta">
        <span>Enter untuk menambahkan</span>
        <span>{foodCount}/{maxFoods}</span>
      </div>
      {foodCount >= maxFoods && <p className="limit-note">Waduh, pilihan sudah penuh. Hapus satu makanan untuk menambah yang baru.</p>}
    </section>
  );
}
