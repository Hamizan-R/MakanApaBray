# MakanApaBray — React + TypeScript

Website untuk menentukan pilihan makanan menggunakan roda putar. Pengguna dapat menambah dan menghapus makanan sendiri, memutar roda, melihat hasil pilihan, dan menyimpan daftar secara otomatis di browser.

## Teknologi

- React 18
- TypeScript
- Vite
- CSS
- LocalStorage untuk menyimpan daftar makanan

## Cara menjalankan

Pastikan Node.js dan npm sudah terpasang.

1. Download file
2. Buka folder `makanapabray-react-ts` di VS Code.
3. Buka terminal VS Code dan pastikan terminal berada di folder yang memiliki `package.json`.
4. Jalankan:

   ```bash
   npm install
   ```

5. Jalankan website:

   ```bash
   npm run dev
   ```

6. Buka alamat lokal yang ditampilkan Vite di terminal (umumnya `http://localhost:5173`).

Untuk memeriksa TypeScript dan membuat hasil produksi, jalankan:

```bash
npm run build
```

## Fitur

- Menambahkan nama makanan sendiri.
- Menghapus makanan dari daftar.
- Roda putar dengan animasi dan hasil acak.
- Minimal 2 makanan agar roda dapat diputar.
- Maksimal 12 makanan agar label roda tetap mudah dibaca.
- Hasil pilihan ditampilkan melalui dialog.
- Daftar makanan disimpan di LocalStorage.
- Mengembalikan daftar ke contoh makanan awal.
- Tampilan responsif untuk desktop dan ponsel.

## Struktur folder

```text
src/
├── components/
│   ├── FoodInput.tsx
│   ├── FoodItem.tsx
│   ├── FoodList.tsx
│   ├── Header.tsx
│   ├── ResultModal.tsx
│   └── SpinWheel.tsx
├── data/
│   └── foods.ts
├── types/
│   └── index.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Contoh komponen dengan props

Syarat minimal tiga komponen yang memiliki props sudah dipenuhi. Beberapa contohnya:

| Komponen | Props |
|---|---|
| `Header` | `foodCount`, `onReset` |
| `FoodInput` | `onAdd`, `foodCount`, `maxFoods`, `disabled` |
| `FoodItem` | `food`, `index`, `onRemove`, `disabled` |
| `FoodList` | `foods`, `onRemove`, `onRestore`, `disabled` |
| `SpinWheel` | `foods`, `rotation`, `isSpinning`, `onSpin`, `onTransitionEnd` |
| `ResultModal` | `food`, `onClose`, `onSpinAgain` |

## Catatan

Daftar makanan disimpan di browser yang sama menggunakan LocalStorage. Proyek ini tidak memerlukan akun, backend, atau database.