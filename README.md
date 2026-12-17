# Adrian Irimie — Kínai → Magyar fordítás (bemutató weboldal)

Egyszerű, önálló statikus bemutató-oldal a kínai → magyar fordítói
szolgáltatáshoz. Nincs keretrendszer, nincs build lépés: **megnyitod az
`index.html`-t, és működik** (internet nélkül is — a Google Fonts csak
akkor töltődik be, ha van kapcsolat, a rendszer betűtípusokra esik vissza).

## Fájlok

| Fájl | Méret (hozzávetőleg) | Szerep |
|------|----------------------|--------|
| `index.html` | ~35 KB | A teljes tartalom (magyar alapértelmezés + `data-hu`/`data-en`/`data-zh` fordítások) |
| `style.css` | ~28 KB | Teljes design: navy + arany + kínai piros, reszponzív, nyelvváltó |
| `script.js` | ~11 KB | Nyelvváltó, görgetés-reveal, mobil menü, hero porthatás, űrlap ellenőrzés |
| `README.md` | — | Ez a fájl |

**Összesen: ~74 KB** (a 100 KB-os limit alatt).

## Szekciók

1. **Hero** — „Kínai termék. Magyar piac.", GPSR-badge, CTA, statisztikák,
   animált gradient (aurora) + vászon porthatás + lebegő kínai karakterek.
2. **Szolgáltatások** — 4 kártya: kézikönyv, termékleírás & címke,
   weboldal & webshop, GPSR-dokumentáció (inline SVG ikonok).
3. **Miért én** — 4 érv + „Ellenőrzőlista" panel + idézet.
4. **Csomagok** — Alap 2.000 ¥ (~278 €), Standard 3.000 ¥ (~418 €, kiemelt),
   Prémium 4.000 ¥ (~557 €); alatta megjegyzés az egyedi, 5.750 ¥-tól
   (kb. 800 €) induló ajánlatokról. Az árak jüanban vannak, az euró
   csak tájékoztató (1 ¥ ≈ 0,1392 €, EKB 2026-12-17).
5. **Kapcsolat** — név / e-mail / üzenet űrlap (vizuális, nem küld semmit)
   + `irimieadrian9@gmail.com` mailto hivatkozás, székhely: Németország / EU.
6. **Lábléc** — név, copyright, 谢谢.

A tetején **demó-sáv** (angol + kínai szöveggel, bezárható) jelzi a
látogatónak, hogy bemutatót lát.

## Nyelvváltó (HU / EN / 中文)

A navigációs sáv jobb oldalán három gomb: **🇭🇺 HU · 🇬🇧 EN · 🇨🇳 中文**
(alapértelmezés: magyar).

- Minden szöveges elem `data-hu`, `data-en` és `data-zh` attribumumot
  hordoz (123 ilyen elem van: menü, hero, szolgáltatások, érvek,
  csomagok, kapcsolat, lábléc, űrlapcímék és placeholder-ek).
- A `script.js` `applyLang()` függvény felülírja a szöveget, a
  `document.documentElement.lang` értékét (`hu` / `en` / `zh-Hans`), a
  oldal `<title>`-jét és a gombok aktív állapotát.
- A választás **`localStorage`-ba** kerül (`adrianSiteLang`), így a
  következő látogatásnál megmarad.
- A dinamikus szövegek (űrlap-üzenetek, menü `aria-label`) a `T`
  objektumban vannak, szintén három nyelven.
- **Az árak minden nyelven jüanban maradnak** (¥2.000 / ¥3.000 / ¥4.000),
  az euró-átváltás kis szövegként ott marad alattuk.
- **A demó-sáv változatlan** (mindig angol + kínai).
- Kínai módban a dekoratív kínai eyebrow-jelvény (`服务` stb.) eltűnik,
  hogy ne ismételje a fejlécet: `html[lang="zh-Hans"] .eyebrow__cn`.

## Futtatás helyben

```bash
# egyszerűen nyisd meg a fájlt a böngészőben, vagy:
cd fordito-weboldal-demo
python3 -m http.server 8080
# → http://localhost:8080
```

## Üzemeltetés GitHub Pages-szel

1. Hozz létre egy **új, nyilvános** repót a GitHubon (pl. `fordito-weboldal-demo`).
2. Töltsd fel a mappa tartalmát a gyökér szintre:

   ```bash
   cd fordito-weboldal-demo
   git init
   git add .
   git commit -m "Első verzió"
   git branch -M main
   git remote add origin https://github.com/FELHASZNALONEV/fordito-weboldal-demo.git
   git push -u origin main
   ```

3. GitHub → **Settings → Pages** → Source: `Deploy from a branch`,
   Branch: `main`, mappa: `/ (root)` → **Save**.
4. 1–2 perc múlva elérhető:
   `https://FELHASZNALONEV.github.io/fordito-weboldal-demo/`

Saját domainhez: Settings → Pages → **Custom domain** (pl.
`irimie-translation.hu`), majd a DNS-nél CNAME bejegyzés a
`FELHASZNALONEV.github.io` címre.

## Testreszabás

- **E-mail cseréje:** keresd az `index.html`-ben az `irimieadrian9@gmail.com`
  szöveget (mailto hivatkozás, lábléc, űrlap `action`, űrlap-megjegyzés) —
  és a `script.js` `note.textContent` sorát.
- **Árak:** a `#csomagok` szekció három `price__amount` blokkja (jüan) és a
  hozzájuk tartozó `price__eur` sor (euró, 1 ¥ ≈ 0,1392 €).
- **Demó-sáv:** `#demoBanner` blokk a `index.html` tetején; stílusa a
  `style.css` `.demobanner` szabályai, logikája a `script.js` 0. lépése
  (bezárás `sessionStorage`-ba íródik).
- **Nyelvek:** az `index.html` `data-hu` / `data-en` / `data-zh`
  attribútumai (szöveg) és `data-hu-ph` / `data-en-ph` / `data-zh-ph`
  (placeholder); a JS-ben lévő stringek a `script.js` `T` objektumban.
  Új nyelv hozzáadása: `LANGS` tömb + `T[nyelv]` + az attribútumok.
- **Színek:** a `style.css` elején lévő `:root` változók
  (`--navy`, `--gold`, `--red`).
- **Betűtípusok:** Google Fonts link a `index.html` `<head>`-jében;
  offline változathoz töröld a három `<link>` sort (a rendszerbetűkkel
  is jól néz ki).

## Akadálymentesség

- `prefers-reduced-motion` támogatás (minden animáció kikapcsol).
- Címkézett űrlapmezérek, `aria-label` a menühöz, látható fókuszgyűrű.
- Megfelelő szöveg/kontraszt arány a sötét háttéren.

> **Megjegyzés:** a weboldal bemutató jellegű. Az űrlap nem küld adatot —
> élesítéshez pl. Formspree, Netlify Forms vagy saját backend szükséges.
