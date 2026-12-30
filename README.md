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
hanya dipakai untuk login. Semua data lewat `src/lib/api.ts`. Tambah komponen dengan
`npx shadcn@latest add <nama>`.
