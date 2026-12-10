# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
# kenalminat

## Direktori kampus

Halaman Kampus mengambil daftar nama dan situs perguruan tinggi dari APIPedia melalui route server `/api/kampus`. Route ini meneruskan token API dari environment server; token tidak dikirim ke browser.

Untuk pengembangan lokal, salin `.env.example` menjadi `.env.local`, lalu isi `APIPEDIA_API_KEY` dengan token dari console APIPedia. Jalankan aplikasi dengan `npm run dev`.

Untuk deployment Vercel, tambahkan `APIPEDIA_API_KEY` di Project Settings → Environment Variables. Jangan gunakan prefix `VITE_` untuk token ini.

Endpoint direktori tidak menyediakan data PDDikti, program studi, jalur seleksi, daya tampung, atau jumlah peminat. Data seleksi program studi tetap dikelola terpisah.

## Rekomendasi hasil tes

Hasil tes menampilkan tiga jurusan eksplorasi berdasarkan rata-rata dimensi RIASEC yang dipetakan ke aktivitas bidang. Saran kampus dicari lewat PDDikti dan diurutkan menurut akreditasi program studi pada tiga hasil yang diperiksa. Pencarian ini memakai API PDDikti APIPedia; token harus memiliki scope PDDikti Search dan akun harus memiliki perangkat PDDikti Wrapper berstatus Siap. Jika menerima 403, perbarui scope token di Console APIPedia, lalu perbarui `APIPEDIA_API_KEY` di `.env.local` (lokal) atau Environment Variables (Vercel). Pemetaan jurusan merupakan rancangan eksplorasi awal dan belum tervalidasi psikometrik.
