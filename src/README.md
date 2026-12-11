src/
  main.jsx
  App.jsx              # navbar dan route
  index.css            # Tailwind dan token warna
  data/foods.js        # P2
  components/          # Card3D.jsx (P2), Layer.jsx (P1), FlipCard.jsx (P2)
  pages/
    Beranda.jsx        # P1
    Menu.jsx           # P2
    Detail.jsx         # P2
    Filosofi.jsx       # P1
    Kuis.jsx           # P2 (bonus)

1.	Di Menu.jsx, tampilkan semua data dengan foods.map() di dalam grid grid gap-8 sm:grid-cols-2 lg:grid-cols-4.
2.	Gambar piring dengan div bulat; ambil warnanya dari food.warna.
3.	Bungkus setiap kartu dengan Link ke alamat /menu/ + food.slug.
4.	Coba tambahkan translate-z-10 pada piring agar tampak melayang.
