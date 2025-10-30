# GitHub Pages Deployment

Workflow ini akan otomatis deploy aplikasi Anda ke GitHub Pages ketika Anda push ke branch `main`.

## Setup GitHub Pages

1. Buka repository Anda di GitHub
2. Pergi ke **Settings** > **Pages**
3. Di bagian **Source**, pilih **GitHub Actions**
4. Push kode Anda ke branch `main`
5. Workflow akan otomatis berjalan dan deploy aplikasi Anda

## Konfigurasi Base URL

Jika repository Anda di-deploy ke `username.github.io/repo-name/`, Anda perlu mengubah `base` di `vite.config.ts`:

```typescript
base: mode === 'production' ? '/repo-name/' : '/',
```

Ganti `repo-name` dengan nama repository Anda.

Jika Anda menggunakan custom domain atau deploy ke root (`username.github.io`), biarkan seperti ini:

```typescript
base: mode === 'production' ? '/' : '/',
```

## Build Manual

Untuk build manual:
```bash
npm run build
```

File hasil build akan ada di folder `dist/`.
