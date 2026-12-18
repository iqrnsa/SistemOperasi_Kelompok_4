# Water Eye — Portal Dokumentasi Server

Website dokumentasi teknis untuk proyek akhir Sistem Operasi: Web Server Linux menggunakan Ubuntu 24.04 LTS dan Apache2.

## File
- `index.html` — struktur halaman portal.
- `style.css` — tema visual responsif.
- `script.js` — navigasi mobile, checklist pengujian, dan tombol salin perintah.

## Menjalankan lokal
Buka `index.html` melalui browser, atau jalankan server pengembangan sederhana:
```bash
python3 -m http.server 8000
```
Kemudian buka `http://localhost:8000`.

## Deploy ke server Apache
1. Pastikan lokasi DocumentRoot pada Virtual Host aktual.
2. Salin file website ke DocumentRoot tersebut, misalnya:
   ```bash
   sudo cp -r ./* /var/www/watereye/
   ```
   Sesuaikan `/var/www/watereye/` dengan konfigurasi server sebenarnya.
3. Pastikan permission file dapat dibaca Apache.
4. Uji melalui `https://site1.kelompok4.local`.

## Data yang perlu diverifikasi sebelum demo
Konten berikut sengaja tidak diisi dengan angka/asumsi yang belum diberikan:
- RAM, CPU, kapasitas disk, dan hostname aktual server.
- DocumentRoot dan nama file Virtual Host aktual.
- Detail sertifikat: issuer, subject/SAN, masa berlaku, fingerprint, dan apakah self-signed.
- Status aktual UFW dan daftar rule.
- Kode redirect HTTP (301/302) yang benar-benar dikonfigurasi.

Alamat `192.168.56.103`, hostname `site1.kelompok4.local`, Ubuntu 24.04 LTS, Apache2, port HTTP 80, HTTPS 443, dan nama sertifikat `watereye.crt` mengikuti informasi proyek yang diberikan.

## Catatan keamanan
Jangan unggah private key (`.key`), password, token, atau kredensial ke repository publik.
