export default function Beranda() {
  return <><h1>Beranda</h1><div class="relative h-[420px] overflow hidden">
      <img
          src="/images/hero.jpg"
          alt="hero"
          class="absolute inset-0 h-full w-full object-cover" />
      <div class="absolute inset-0 bg-black/50"></div>
      <div class="relative z-10 flex h-full items-center justify-center">
          <h1 class="text-4xl font-bold text-white">Selamat Datang di Situs Makanan Tradisional Minangkabau</h1>
      </div>
  </div></>
}
