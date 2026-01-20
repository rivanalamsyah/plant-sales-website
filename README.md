# BibitUnggul - Template Website Nursery Premium

## Deskripsi Proyek

BibitUnggul adalah template website modern untuk nursery tanaman yang menyediakan solusi lengkap bagi bisnis penjualan bibit tanaman berkualitas tinggi. Website ini dirancang dengan antarmuka yang elegan dan responsif, memungkinkan pelanggan untuk menjelajahi berbagai kategori bibit tanaman, melihat detail produk, dan melakukan pemesanan melalui WhatsApp.

### Fitur Utama

- **Landing Page Lengkap**: Hero section, statistik, kategori produk, galeri produk, layanan, testimoni, FAQ, dan informasi kontak
- **Kategori Produk**: Bibit sayuran, buah, tanaman hias, pupuk, dan alat pertanian
- **Responsif**: Desain yang optimal untuk desktop, tablet, dan mobile
- **Animasi Modern**: Menggunakan Framer Motion untuk animasi yang halus
- **Integrasi WhatsApp**: Sistem pemesanan langsung melalui WhatsApp
- **UI/UX Modern**: Menggunakan Shadcn/ui dan Tailwind CSS

## Teknologi yang Digunakan

- **Framework**: Next.js 15 dengan TypeScript
- **Styling**: Tailwind CSS 4 dengan animasi
- **UI Components**: Shadcn/ui (Radix UI)
- **Database**: Prisma dengan SQLite
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: React Hook Form dengan Zod validation
- **Charts**: Recharts
- **Authentication**: NextAuth.js
- **Internationalization**: Next-intl

## Persyaratan Sistem

- Node.js 18+
- npm atau yarn
- Git

## Instalasi dan Setup

1. **Clone repository**:
   ```bash
   git clone https://github.com/rivanalamsyah/bibitunggul.git
   cd bibitunggul
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Setup database**:
   ```bash
   npm run db:generate
   npm run db:push
   ```

4. **Jalankan development server**:
   ```bash
   npm run dev
   ```

5. **Buka browser** dan akses `http://localhost:3000`

## Build untuk Production

```bash
npm run build
npm start
```

## Struktur Proyek

```
bibitunggul/
├── src/
│   ├── app/                 # Next.js App Router
│   ├── components/          # Komponen React
│   │   ├── layout/         # Layout components
│   │   ├── sections/       # Section components
│   │   └── ui/             # UI components (Shadcn)
│   ├── constants/          # Konstanta aplikasi
│   ├── data/               # Data statis
│   ├── hooks/              # Custom hooks
│   ├── lib/                # Utility libraries
│   ├── types/              # TypeScript types
│   └── utils/              # Utility functions
├── prisma/                 # Database schema
├── public/                 # Static assets
└── screenshoot/           # Screenshots
```

## Konfigurasi

### Environment Variables

Buat file `.env.local` di root directory:

```env
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
DATABASE_URL="file:./db/custom.db"
```

### Database

Proyek ini menggunakan Prisma dengan SQLite untuk development. Untuk production, dapat dikonfigurasi ke database lain seperti PostgreSQL atau MySQL.

## Penggunaan

### Menambah Produk Baru

Edit file `src/data/products.ts` untuk menambah produk baru:

```typescript
{
  id: 'produk-baru',
  name: 'Nama Produk',
  category: 'Kategori',
  price: 50000,
  // ... properti lainnya
}
```

### Menambah Kategori

Edit file `src/data/categories.ts` untuk menambah kategori baru.

### Kustomisasi Konten

- **Informasi Kontak**: Edit `src/constants/index.ts`
- **Data Produk**: Edit `src/data/products.ts`
- **Testimoni**: Edit `src/data/testimonials.ts`
- **FAQ**: Edit `src/data/faqs.ts`

## Deployment

### Vercel (Recommended)

1. Push kode ke GitHub
2. Connect repository ke Vercel
3. Deploy otomatis

### Docker

```bash
docker build -t bibitunggul .
docker run -p 3000:3000 bibitunggul
```

## Kontribusi

1. Fork repository
2. Buat branch fitur baru (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## Lisensi

Proyek ini menggunakan lisensi MIT. Lihat file `LICENSE` untuk detail lebih lanjut.

## Dukungan

Jika Anda mengalami masalah atau memiliki pertanyaan, silakan hubungi:

- **Email**: alamsyahrivan14@gmail.com
- **Telepon**: 085591142923
- **GitHub**: [rivanalamsyah](https://github.com/rivanalamsyah)

## Screenshot

Lihat folder `screenshoot/` untuk melihat tampilan website.

---

**BibitUnggul** - Solusi modern untuk bisnis nursery Anda.
