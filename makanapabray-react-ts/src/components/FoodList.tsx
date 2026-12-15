import type { Food } from '../types';
import { FoodItem } from './FoodItem';

interface FoodListProps {
  foods: Food[];
  onRemove: (id: string) => void;
  onRestore: () => void;
  disabled?: boolean;
}

export function FoodList({ foods, onRemove, onRestore, disabled = false }: FoodListProps) {
  return (
    <section className="panel list-panel" aria-labelledby="list-heading">
      <div className="list-heading-row">
        <div>
          <p className="eyebrow">YANG BISA DIPILIH</p>
          <h2 id="list-heading">Menu andalanmu <span className="list-total">({foods.length})</span></h2>
        </div>
        {foods.length > 0 && <span className="list-badge">{foods.length} menu</span>}
      </div>
      {foods.length > 0 ? (
        <ul className="food-list">
          {foods.map((food, index) => (
            <FoodItem key={food.id} food={food} index={index} onRemove={onRemove} disabled={disabled} />
          ))}
        </ul>
      ) : (
        <div className="empty-list">
          <span aria-hidden="true">:(</span>
          <strong>Daftarnya masih kosong</strong>
          <p>Tambahkan makanan dulu bray</p>
          <button className="text-button restore-button" type="button" onClick={onRestore}>Isi dengan contoh makanan</button>
        </div>
      )}
    </section>
  );
}
