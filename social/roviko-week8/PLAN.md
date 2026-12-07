# Roviko contentweek 8 · ma 7 dec – zo 13 dec 2026

Dezelfde vier posts per dag als in week 7, met dezelfde banners als één set. 28 posts in totaal. Per dag één map en één zip, met de posts in de volgorde waarin je ze plaatst.

## Elke dag

| Tijd | Post | Wat |
|---|---|---|
| 08:00 | **What flag is this?** (16 slides) | Paspoortstijl: 7 vlaggen, bij elk antwoord een stempel en een feitje. Bijna alleen vlaggen die nog niet in de quiz zaten. |
| 12:30 | **Map challenge** (12 slides) | Drie opties per land (A, B of C). |
| 17:30 | **Roviko explains** (video met stem) | Hook-kaart, voortgangsbalk, ondertitels woord voor woord, tellers, stempels, flits en schud. Andere muziek dan vorige week. |
| 19:00 | **Flag twins** (5 slides) | De titel noemt de landen in een andere volgorde dan A, B, C. Geen enkele set is eerder gebruikt. |

## Per dag

| Dag | What flag is this? | Map challenge | Roviko explains | Flag twins |
|---|---|---|---|---|
| ma 7 dec | Europe, Medium | 70 Europe | 3 landen die helemaal ingesloten zijn (Lesotho, San Marino, Vaticaanstad) | Guinea-Bissau, Madagascar, Benin, VAE |
| di 8 dec | West Africa, Hard | 71 Africa | China en Rusland hebben allebei 14 buurlanden | Tadzjikistan, Iran, Hongarije |
| wo 9 dec | Middle East en North Africa, Medium | 72 Asia | In Panama komt de zon op boven de Stille Oceaan | Kiribati, Antigua, Malawi (opkomende zon) |
| do 10 dec | Central en East Africa, Hard | 73 The Americas | Maar 2 landen zijn dubbel ingesloten (Oezbekistan, Liechtenstein) | Namibië, Trinidad, Salomonseilanden, St Kitts |
| vr 11 dec | Around the world, Medium | 74 Islands only | Indonesië is breder dan de Verenigde Staten | Mozambique, Kenia, Angola, Eswatini |
| za 12 dec | The islands, Hard | 75 The Middle East | Brazilië grenst aan bijna elk land, en aan Frankrijk | Noord-Macedonië, Kirgizië, Japan (zon) |
| zo 13 dec | Africa, Legend | 76 Around the world (Malta: 52 jaar republiek) | Europa en Afrika liggen maar 14 km uit elkaar | Libanon, Equatoriaal-Guinea, Belize (boom) |

Captions: één tekst per post, kopiëren en plakken. Elke caption heeft **5 hashtags, altijd met #fyp**.

## Bronbestanden

- `roviko-shorts/data/w8.js` (vlaggen), `data/w8ex.js` (uitlegvideo's), `roviko-carousels/data/posts.js` 70–76
- Sjablonen: `src/w8-explain.js`, `src/w8-banner.js`, `src/w5-gtf.js` (?w=8), `src/w2-car.js` (?w=8)
- Stem: `python3 build/w5-voice.py <kokoro_dir> --week 8`; video's: `build/w8ex.sh`; bundelen: `python3 build/w8_pack.py`; captions in `build/w8_posts.py`
- Muziek (niet in de repo, Mixkit-licentie): zie `roviko-shorts/README.md`; deze week Bob, Fun and Games, Life is a Dream, Aerobic Fashion, Mi Gente, Light it Up Boy, Upbeat Jazz.
