# DESIGN.md — SweetLimits Design Direction

## Identity
- **Product:** SweetLimits — pemantau asupan gula harian & pemindai label nutrisi BPOM untuk membantu pengguna Indonesia menjaga batas konsumsi gula sesuai pedoman Kemenkes RI (maks. 50g/hari) dan target personal WHO.
- **Character:** Tenang, presisi klinis, membumi (*calm, clinical-clear, grounded*).
- **World:** Label Informasi Nilai Gizi kemasan pangan Indonesia & buku catatan medis bersih — permukaan matte netral, tinta slate tajam, satu aksen hijau daun *emerald* yang konsisten.
- **Audience:** Pengguna dewasa di Indonesia yang memantau asupan gula harian untuk pencegahan diabetes dan pola hidup sehat di perangkat mobile.

## Visual Signature & Moments
- **Moments:**
  1. **Ring Gauge Kuota Harian (Beranda):** Titik fokus utama dengan angka `tabular-nums`, sisa kuota, dan status batas yang dihitung langsung dari data nyata.
  2. **Grafik Distribusi Mingguan/Bulanan (Tren):** Bar chart bersih dengan garis batas harian `30g` yang jelas dan satu warna aksen untuk hari aman serta warna bahaya untuk hari melewati batas.
- **Signature Detail:** Ekuivalensi takaran gula nyata (`gram` ↔ `sdt` / `sdm`) yang konsisten dan terhitung otomatis di setiap angka asupan.

## Dials (`antislop`)
- **ENERGY:** 2 (Tenang, fokus pada keterbacaan data gizi harian)
- **RHYTHM:** 2 (Komposisi bervariasi sesuai peran tiap blok: gauge utama, daftar log, form biometrik, grafik tren)
- **MOTION:** 1 (Umpan balik taktil singkat pada interaksi; tanpa animasi loop dekoratif atau `transition: all`)

## Color Tokens
Semua warna UI wajib merujuk pada CSS custom properties di `:root` (tanpa hex inline yang bertentangan dan tanpa aksen ungu/indigo AI).

| Role | Token | Hex | Penggunaan |
| --- | --- | --- | --- |
| Primary Accent | `--primary` | `#047857` | Aksi utama, tombol aktif (kontras putih `5.48:1` WCAG AA) |
| Primary Hover | `--primary-hover` | `#065F46` | Hover tombol utama |
| Primary Dark | `--primary-dark` | `#065F46` | Teks tautan & aksen ber-kontras tinggi (`7.68:1` pada putih) |
| Primary Deep | `--primary-deep` | `#022C22` | Angka utama pada permukaan lembut |
| Primary Soft | `--primary-soft` | `#ECFDF5` | Permukaan sorotan status aman / opsi aktif |
| Primary Border | `--primary-border` | `#A7F3D0` | Border halus untuk sorotan aman |
| Canvas / Surface | `--bg-surface` / `--bg-app` | `#F8FAFC` | Latar aplikasi mobile |
| Card | `--bg-card` | `#FFFFFF` | Kartu konten datar dengan border `1px` |
| Subtle Surface | `--bg-subtle` | `#F1F5F9` | Segmented track, chip netral, hover baris |
| Ink Primary | `--text-main` | `#0F172A` | Judul, angka utama |
| Ink Secondary | `--text-body` | `#334155` | Teks isi |
| Ink Muted | `--text-muted` | `#475569` | Metadata, sublabel (kontras `6.9:1` pada `#F1F5F9`) |
| Border Default | `--border-card` | `#E2E8F0` | Pemisah kartu & input |
| Semantic Warning | `--warning` / `--warning-bg` | `#B45309` / `#FFFBEB` | Asupan sedang / mendekati batas |
| Semantic Danger | `--danger` / `--danger-bg` | `#B91C1C` / `#FEF2F2` | Melebihi batas harian / gula tinggi (`5.89:1` pada `#FEF2F2`) |
| Semantic Info | `--info` / `--info-bg` | `#0369A1` / `#F0F9FF` | Informasi regulasi / satuan |

## Typography
- **Heading / UI:** `Plus Jakarta Sans` (weight `500`, `600`, `700` untuk angka/judul utama; hindari `800` berlebihan).
- **Body:** `Inter` (weight `400`, `500`, `600`).
- **Angka:** Wajib `font-variant-numeric: tabular-nums` dan format desimal konsisten (`20.5 g`, `30.0 g`).
- **Keterbacaan:** Ukuran minimum `11px` di seluruh layar; gunakan *sentence case* (hindari label uppercase ber-tracking).

## Spacing & Radii
- **Grid Spasi:** Kelipatan `4px` (`4`, `8`, `12`, `16`, `20`, `24`, `32`).
- **Radius Konsisten:**
  - Badge / chip / tombol kecil: `--radius-xs: 6px` atau `--radius-sm: 8px`
  - Input & tombol utama/sekunder: `--radius-md: 12px`
  - Kartu konten & modal: `--radius-lg: 16px`
  - Kartu hero / bottom dock: `--radius-xl: 20px`
  - Avatar / tombol scan bulat / toggle: `--radius-full: 9999px`

## Surfaces, Icons & Motion
- **Surfaces:** Flat dengan border `1px solid var(--border-card)`. Tanpa gradien dekoratif pada kartu dan tanpa shadow pada kartu diam. Shadow hanya untuk elemen melayang (*bottom dock*, *modal*, *toast*).
- **Icons:** Satu set ikon garis SVG seragam (`stroke-width: 1.75`–`2`, ukuran `16px`–`20px`) memakai warna peran teks atau semantik. Nol emoji pada antarmuka.
- **Motion:** Hanya properti spesifik (`background-color`, `border-color`, `color`, `transform`, `opacity`). Tidak boleh `transition: all` atau `hover:scale` pada kartu. Patuhi `prefers-reduced-motion`.

## Craftsmanship & Accessibility Rules
- **Data Truth:** Satu sumber kebenaran dari `appState` — tidak ada angka hardcoded yang bertentangan antar layar. Semua persentase, sisa kuota, rata-rata, dan ekuivalen sendok dihitung secara dinamis.
- **No Fabricated Claims:** Dilarang menampilkan klaim enkripsi/akurasi medis atau persentase statistik tanpa sumber nyata.
- **WCAG 2.1 AA:** Izinkan zoom (`viewport` tanpa `user-scalable=no`), target sentuh minimal `44×44px`, semua kontrol interaktif berupa `<button>`/`<a>` native dengan fokus terlihat (`:focus-visible`), `aria-label` pada tombol ikon, serta `role="dialog"` + tutup via `Escape` pada modal.
- **UI States:** Setiap daftar/formulir menyediakan state *empty*, *loading*, *error/validasi*, dan feedback non-blocking (*toast* / *confirm dialog* in-app, bukan `alert()`/`confirm()`).
