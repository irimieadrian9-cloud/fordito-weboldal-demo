# Adrian Irimie — Kínai → Magyar fordítás (bemutató weboldal)

Egyszerű, önálló statikus bemutató-oldal a kínai → magyar fordítói
szolgáltatáshoz. Nincs keretrendszer, nincs build lépés: **megnyitod az
`index.html`-t, és működik** (internet nélkül is — a Google Fonts csak
akkor töltődik be, ha van kapcsolat, a rendszer betűtípusokra esik vissza).

## Fájlok

| Fájl | Méret (hozzávetőleg) | Szerep |
|------|----------------------|--------|
| `index.html` | ~18 KB | A teljes tartalom (magyar szöveg, dekoratív kínai karakterekkel) |
| `style.css` | ~26 KB | Teljes design: navy + arany + kínai piros, reszponzív |
| `script.js` | ~6 KB | Görgetés-reveal, mobil menü, hero porthatás, űrlap ellenőrzés |
| `README.md` | — | Ez a fájl |

**Összesen: ~51 KB** (a 100 KB-os limit alatt).

## Szekciók

1. **Hero** — „Kínai termék. Magyar piac.", GPSR-badge, CTA, statisztikák,
   animált gradient (aurora) + vászon porthatás + lebegő kínai karakterek.
2. **Szolgáltatások** — 4 kártya: kézikönyv, termékleírás & címke,
   weboldal & webshop, GPSR-dokumentáció (inline SVG ikonok).
3. **Miért én** — 4 érv + „Ellenőrzőlista" panel + idézet.
4. **Csomagok** — Alap 278 €, Standard 418 € (kiemelt), Prémium 557 €;
   alatta megjegyzés az egyedi, 800 €-tól induló ajánlatokról.
5. **Kapcsolat** — név / e-mail / üzenet űrlap (vizuális, nem küld semmit)
   + `adrian@example.com` mailto hivatkozás.
6. **Lábléc** — név, copyright, 谢谢.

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

- **E-mail cseréje:** keresd az `index.html`-ben az `adrian@example.com`
  szöveget (3 helyen: mailto hivatkozás, lábléc, űrlap-visszajelzés a
  `script.js`-ben) — és a `script.js` `note.textContent` sorát.
- **Árak:** a `#csomagok` szekció három `price__amount` blokkja.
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
