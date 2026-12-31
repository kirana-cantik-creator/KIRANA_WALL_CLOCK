# KIRANA WALL CLOCK 1.2.0 (KIRANA CANTIK)
## GitHub Pages dan PWA
Unggah semua isi folder ke repo, buka Settings > Pages > branch main. Buka alamatnya di Chrome Android, pilih "Instal aplikasi".
Saat memperbarui file, naikkan versi `V` di service-worker.js.
## APK (perlu Node 20+, Android Studio, JDK 21)
    npm install
    npm run www
    npx cap add android
    npx capacitor-assets generate --android
    python3 tools/add-widget.py
    npm run sync
    npx cap open android
Di android/app/src/main/AndroidManifest.xml tambahkan:

    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM"/>
    <uses-permission android:name="android.permission.VIBRATE"/>

Lalu Build > Build APK. Izinkan notifikasi serta "Alarm & pengingat", dan matikan pembatasan baterai.
Alarm APK yang berbunyi di latar belakang berupa notifikasi (suara bawaan notifikasi), bukan layar alarm penuh.
## Uji
Cek jam vs jam HP, ganti tema/warna, buat alarm 1 menit ke depan, stopwatch/lap, timer 1 menit, tambah kota, backup lalu restore, mode pesawat, layar penuh portrait/landscape.
## Ekstrak ZIP otomatis
1. Di repo GitHub, buat file `.github/workflows/extract.yml` (Add file > Create new file) dan tempel isinya.
2. Settings > Actions > General > Workflow permissions: Read and write.
3. Unggah ZIP ke root repo. File dengan nama sama akan ditimpa, lalu ZIP dihapus.
## Sinkron Gist
github.com/settings/tokens > token classic, centang `gist` saja. Isi di menu Atur. Wallpaper tidak ikut disinkronkan.
## Info
Dibuat oleh KIRANA CANTIK. Kritik dan saran: WhatsApp 085604987866.
## Versi 1.2
Jadwal sholat dan kiblat, hari penting, Pomodoro, lonceng per jam, mode malam otomatis, nada alarm sendiri.
Izin lokasi untuk APK ditambahkan oleh tools/add-widget.py.
Belum ada: layar alarm penuh di latar belakang pada APK (masih notifikasi). Nada sendiri hanya berbunyi saat aplikasi terbuka.
