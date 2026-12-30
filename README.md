# POSTaste Web

Dashboard owner: React, Vite, Tailwind, shadcn/ui. Rencana:
[PLAN.md](../postaste-mobile/docs/PLAN.md).

```sh
cp .env.example .env   # lalu isi
npm install
npm run dev
npm run build && npm run lint
```

Alamat web harus terdaftar di `WEB_ORIGINS` backend dan di redirect URL Supabase Auth. Supabase
hanya dipakai untuk login. Semua data lewat API Go. Tambah komponen dengan
`npx shadcn@latest add <nama>`.

## Struktur

Ketergantungan mengarah ke dalam: `pages` -> `application` -> `domain` <- `data`. Dijaga oleh
`.oxlintrc.json`. Hanya `main.tsx` yang mengenal lapisan data.

| Folder | Isi |
|---|---|
| `src/domain` | Tipe data, aturan, dan interface repository |
| `src/data` | API Go dan login Supabase |
| `src/application` | Hook yang dipakai halaman (TanStack Query) |
| `src/pages`, `src/components` | Tampilan. `components/ui` berisi komponen shadcn |
