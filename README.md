# Grid 13x13 Radial Rotate (`Grid13x13_RadialRotate.jsx`)

Skrip ExtendScript (`.jsx`) untuk Adobe Illustrator yang mengotomatiskan pembuatan pola grid **13 × 13** (169 sel) dengan transisi sudut rotasi dinamis dari satu objek pusat, tanpa mengubah proporsi maupun bentuk *path* aslinya (sebagai alternatif *Blend Tool* yang kerap mendistorsi bentuk saat diputar).

---

## Fitur Utama

* **Auto-Grid 13 × 13:** Menggandakan 1 objek pusat (posisi kolom ke-7, baris ke-7) ke seluruh 168 sel di sekelilingnya secara presisi.
* **Input Satuan Sentimeter (`cm`):** Jarak antar pusat kotak dapat langsung diisi dalam satuan `cm` (otomatis dikonversi ke satuan internal `pt` Illustrator).
* **3 Mode Pola Transisi Arah:**
  1. **Radial Memancar:** Seluruh objek otomatis berputar menghadap lurus keluar menjauhi titik tengah.
  2. **Radial Pusaran (Swirl):** Menghadap keluar disertai tambahan rotasi progresif berdasarkan jarak dari titik pusat, membentuk efek pusaran.
  3. **Rotasi Bertahap (Wave/Cincin):** Sudut putar bertambah secara bertahap berdasarkan lapisan/cincin jarak dari titik tengah.
* **Presisi Poros Tengah:** Rotasi dihitung berdasarkan `Transformation.CENTER` sehingga posisi tiap duplikat tetap terkunci tepat di titik tengah masing-masing kotak grid.

---

## Cara Instalasi (Opsional)

Agar skrip selalu muncul di menu Illustrator tanpa perlu mencarinya berulang kali:

1. Salin file `Grid13x13_RadialRotate.jsx` ke folder skrip Adobe Illustrator:
   * **Windows:** `C:\Program Files\Adobe\Adobe Illustrator [Versi]\Presets\en_US\Scripts\`
   * **macOS:** `/Applications/Adobe Illustrator [Versi]/Presets.localized/en_US/Scripts/`
2. Restart Adobe Illustrator. Skrip akan tersedia di menu **File > Scripts > Grid13x13_RadialRotate**.

---

## Cara Penggunaan

1. **Siapkan Objek Pusat:**
   * Buat atau letakkan **1 objek bidang** (bisa berupa *Path*, *Compound Path*, atau *Group*) tepat di kotak tengah grid 13 × 13 (kolom ke-7, baris ke-7).
   * *Tips:* Pastikan arah orientasi utama objek menghadap lurus ke atas agar perhitungan sudut radial selaras.
2. **Seleksi Objek:**
   * Klik objek tengah tersebut (pastikan hanya **1 objek** yang terseleksi).
3. **Jalankan Skrip:**
   * Buka **File > Scripts > Other Script...** (`Ctrl + F12` / `Cmd + F12`), lalu pilih `Grid13x13_RadialRotate.jsx`.
4. **Atur Parameter di Jendela Dialog:**
   * **Jarak Horizontal & Vertikal (`cm`):** Masukkan jarak titik tengah antar kotak (default `2` cm).
   * **Pola Transisi Arah:** Pilih salah satu dari 3 pola yang diinginkan.
   * **Sudut Tambahan / Kelipatan Derajat:** Isi kelipatan sudut (misal `15`) jika memilih mode *Radial Pusaran* atau *Rotasi Bertahap*.
5. Klik **Buat 13x13**.

---

## Catatan Teknis

* **Kompatibilitas:** Adobe Illustrator CC / CS6 ke atas (Windows & macOS).
* **Konversi Satuan:** Skrip menggunakan konstanta `1 cm = 28.3464567 pt`. Jika grid memiliki celah (*gutter*) antar kotak, masukkan total dari `lebar kotak + lebar celah` pada kolom jarak.
