<p align="center">
  <img src="assets/images/logo_horizontal.png" alt="logo" width="40%">
</p>

> Sorszámok, hiánypótlások és ügyintézési káosz – állj be a pult mögé, és tartsd mozgásban a sort!

[![Játékállapot](https://img.shields.io/badge/állapot-játszható-2ea44f)](https://github.com/gergelyhaga/kormanyablakszimulator)
[![Platform](https://img.shields.io/badge/platform-böngésző-0969da)](https://github.com/gergelyhaga/kormanyablakszimulator)
[![Technológia](https://img.shields.io/badge/felépítés-Vite%20%2F%20React%20%2F%20Tailwind-38bdf8)](https://github.com/gergelyhaga/kormanyablakszimulator)

👉 **[Játék indítása böngészőben](https://kormanyablakszimulator.hu)**

<p align="center">
  <img src="docs/screenshots/promo.png" alt="Játékmenet" width="100%">
</p>
---

## Miről szól a játék?

A **Kormányablak Szimulátor** egy böngészős szimulációs és menedzsmentjáték, amelyben egy ügyfélszolgálati pult mindennapi kihívásait kell kézben tartanod. Ahogy gyűlnek a sorszámok és egyre összetettebb ügyekkel érkeznek az ügyfelek, a gyorsaságod, a figyelmed és a jó döntéseid határozzák meg, sikerül-e megakadályozni a teljes várótermi káoszt.

<p align="center">
  <img src="docs/screenshots/promo2.png" alt="Játékmenet" width="100%">
</p>

## Főbb jellemzők

* **Modern moduláris felépítés:** Vite + React 18 + Tailwind CSS alapokon, tiszta `src/{styles,data,engine,components,views}` és `assets/` mappaszerkezettel.
* **Ügyintézési kihívások:** Különböző ügyféltípusok, dokumentumok, sorszámok és váratlan helyzetek kezelése.
* **Pörgős játékmenet:** Fokozatosan nehezedő tempó, ahol minden másodperc és jól kezelt ügy számít.

<p align="center">
  <img src="docs/screenshots/promo3.png" alt="Játékmenet" width="100%">
</p>

## Helyi futtatás

A projekt **Node.js 20+** és **Vite** segítségével futtatható és buildelhető helyben:

1. Klónozd vagy töltsd le a repót:
   ```bash
   git clone https://github.com/gergelyhaga/kormanyablakszimulator.git
   cd kormanyablakszimulator
   ```
2. Telepítsd a függőségeket és indítsd el a fejlesztői szervert:
   ```bash
   npm install
   npm run dev
   ```
3. Éles statikus csomag (`dist/`) előállítása:
   ```bash
   npm run build
   ```

<p align="center">
  <img src="docs/screenshots/promo4.png" alt="Játékmenet" width="100%">
</p>

## AI

A játék Google Geminivel lett fejlesztve az én ötleteim alapján

<p align="center">
  <img src="docs/screenshots/promo5.png" alt="Játékmenet" width="100%">
</p>

## Visszajelzés és ötletek

Találtál egy hibát, vagy van egy jó ötleted új ügytípusra, poénra vagy mechanikára? Nyiss egy **[Issue](https://github.com/gergelyhaga/kormanyablakszimulator/issues)**-t a repóban, és írd meg a javaslatodat!

## Licenc

A projekt saját forráskódja és egyedi grafikai elemei a **[PolyForm Noncommercial License 1.0.0](LICENSE)** (`PolyForm-Noncommercial-1.0.0`) feltételei szerint érhetők el: személyes, oktatási és nem kereskedelmi célra szabadon használhatók és módosíthatók a licencszöveg és a forrásmegjelölés megtartásával; kereskedelmi felhasználás kizárólag Haga Gergely külön írásos engedélyével lehetséges.

<p align="center">
  <img src="docs/screenshots/promo6.png" alt="Játékmenet" width="100%">
</p>
