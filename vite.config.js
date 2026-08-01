import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// PENTING: ganti "NAMA_REPO" di bawah dengan nama repository GitHub kamu
// contoh: kalau repo-nya "absensi-kelas", ubah jadi base: "/absensi-kelas/"
export default defineConfig({
  plugins: [react()],
  base: "/NAMA_REPO/",
});
