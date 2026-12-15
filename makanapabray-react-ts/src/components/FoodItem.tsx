import type { Food } from '../types';

interface FoodItemProps {
  food: Food;
  index: number;
  onRemove: (id: string) => void;
  disabled?: boolean;
}

const FOOD_EMOJIS = ['🍛', '🍜', '🍲', '🍗', '🍢', '🌶️', '🍱', '🥗', '🍔', '🍕', '🥟', '🍝'];

export function FoodItem({ food, index, onRemove, disabled = false }: FoodItemProps) {
  return (
    <li className="food-item">
      <span className="food-item-emoji" aria-hidden="true">{FOOD_EMOJIS[index % FOOD_EMOJIS.length]}</span>
      <span className="food-item-name" title={food.name}>{food.name}</span>
      <button
        className="remove-button"
        type="button"
        onClick={() => onRemove(food.id)}
        disabled={disabled}
        aria-label={`Hapus ${food.name}`}
        title="Hapus makanan"
      >
        ×
      </button>
    </li>
  );
}
