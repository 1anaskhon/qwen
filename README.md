# ALGORA - Python O'rganish Ilovasi

Duolingo uslubidagi, o'zbek tilida Python o'rgatuvchi gamifikatsiyalangan PWA.

## Xususiyatlari
- 100% O'zbek tilida
- Maskot: o'zbek do'ppili qaldirg'och (SVG, animatsiyali)
- Gamifikatsiya: XP, Streak, Hearts
- Offline ishlash (Service Worker)
- Dark/Light mode
- Web Audio API tovushlari

## APK ga o'girish (Capacitor)

Loyiha papkasida terminal oching va ketma-ket bajaring:

~~~bash
npm init -y
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init ALGORA com.algora.python --web-dir=.
npx cap add android
npx cap open android
~~~

Android Studio'da Build -> Build APK(s) ni tanlang.
Tayyor APK: app/build/outputs/apk/debug/ papkasida.

## Fayllar
- index.html, style.css, app.js, lessons.js, manifest.json, service-worker.js

## Ma'lumotlar saqlashi
Barchasi localStorage'da. Offline ham ishlaydi.
