interface HeaderProps {
  foodCount: number;
  onReset: () => void;
}

export function Header({ foodCount, onReset }: HeaderProps) {
  return (
    <header className="topbar">
      <a className="brand" href="#beranda" aria-label="MakanApaBray, kembali ke atas">
        <span className="brand-mark" aria-hidden="true">🍜</span>
        <span className="brand-name">MakanApa<span>Bray</span></span>
      </a>
      <div className="topbar-right">
        <span className="food-count"><span className="count-dot" /> {foodCount} pilihan makanan</span>
        <button className="text-button reset-top" type="button" onClick={onReset}>↻ <span>Reset contoh</span></button>
      </div>
    </header>
  );
}
