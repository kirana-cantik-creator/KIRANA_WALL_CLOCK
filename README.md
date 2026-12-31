# KIRANA WALL CLOCK 1.0.0 (KIRANA CANTIK)
## GitHub Pages dan PWA
Unggah semua isi folder ke repo, buka Settings > Pages > branch main. Buka alamatnya di Chrome Android, pilih "Instal aplikasi".
Saat memperbarui file, naikkan versi `V` di service-worker.js.
## APK (perlu Node 20+, Android Studio, JDK 21)
    npm install
    npm run www
    npx cap add android
    npx capacitor-assets generate --android
    npm run sync
    npx cap open android
Di android/app/src/main/AndroidManifest.xml tambahkan:

    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM"/>
    <uses-permission android:name="android.permission.VIBRATE"/>

Lalu Build > Build APK. Izinkan notifikasi serta "Alarm & pengingat", dan matikan pembatasan baterai.
Alarm APK yang berbunyi di latar belakang berupa notifikasi (suara bawaan notifikasi), bukan layar alarm penuh.
## Uji
Cek jam vs jam HP, ganti tema/warna, buat alarm 1 menit ke depan, stopwatch/lap, timer 1 menit, tambah kota, backup lalu restore, mode pesawat, layar penuh portrait/landscape.
## Belum ada
Widget Android, galeri tema online, sinkronisasi cloud, IndexedDB, pilihan bingkai terpisah, pengaturan posisi dan animasi, kunci orientasi.
