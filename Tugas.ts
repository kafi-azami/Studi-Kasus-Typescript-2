
const books = [
  { id: 1, judul: "TS Dasar", kategori: "Pemrograman", harga: 150000, stok: 10 },
  { id: 2, judul: "NestJS Lanjutan", kategori: "Web", harga: 200000, stok: 5 },
  { id: 3, judul: "Data Structures", kategori: "Ilmu Komputer", harga: 180000, stok: 8 },
  { id: 4, judul: "React untuk Pemula", kategori: "Web", harga: 170000, stok: 12 },
  { id: 5, judul: "Algoritma", kategori: "Ilmu Komputer", harga: 160000, stok: 7 },
];

// 1. Daftar buku berdasarkan kategori
const byCategory = (kategori: string) => {
  return books.filter(book => book.kategori === kategori);
};
console.log("1. Buku kategori Web:", byCategory("Web"));

// 2. Total nilai gudang (stok * harga)
const totalGudang = books.map(book => ({
  judul: book.judul,
  total: book.stok * book.harga
}));
console.log("2. Total nilai gudang:", totalGudang);

// 3. Tambahkan stok untuk penjualan terbesar
const maxStockBook = books.reduce((max, book) =>
  book.stok > max.stok ? book : max
);
maxStockBook.stok += 10;
console.log("3. Buku stok terbesar setelah ditambah:", maxStockBook);

// 4. Konversi ke format ringkas
const ringkas = books.map(book =>
  `${book.judul} — Rp${book.harga} (Stok: ${book.stok})`
);
console.log("4. Format ringkas:", ringkas);

// 5. Menampilkan semua judul buku
console.log("5. Daftar semua judul buku:");
books.forEach(book => console.log(book.judul));
