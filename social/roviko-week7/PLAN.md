# Roviko contentweek 7 · ma 30 nov – zo 6 dec 2026

Dezelfde vier posts per dag als in week 6, met dezelfde banners als één set. 28 posts in totaal. Per dag één map en één zip, met de posts in de volgorde waarin je ze plaatst.

## Elke dag

| Tijd | Post | Wat |
|---|---|---|
| 08:00 | **What flag is this?** (16 slides) | Paspoortstijl: 7 vlaggen, bij elk antwoord een stempel en een feitje. |
| 12:30 | **Map challenge** (12 slides) | Drie opties per land (A, B of C). |
| 17:30 | **Roviko explains** (video met stem) | Hook-kaart, voortgangsbalk, ondertitels woord voor woord, tellers, stempels, flits en schud. |
| 19:00 | **Flag twins** (5 slides) | De titel noemt de landen in een andere volgorde dan A, B, C. Geen enkele set is eerder gebruikt. |

## Per dag

| Dag | What flag is this? | Map challenge | Roviko explains | Flag twins |
|---|---|---|---|---|
| ma 30 nov | Europe, Medium | 63 Europe | Alaska is the most northern, western AND eastern state | Costa Rica, North Korea, Thailand |
| di 1 dec | The Americas, Hard | 64 Africa | Canada and Denmark fought a whisky war (Hans Island) | Micronesia, Bosnia, Somalia |
| wo 2 dec | Asia, Medium | 65 Asia | Spain is in the wrong time zone | Georgia, Switzerland, Tonga, Denmark |
| do 3 dec | Africa, Hard | 66 The Americas | Countries stuck inside other countries (Kaliningrad, Cabinda, Oman, Baarle) | Bahrain, Latvia, Qatar |
| vr 4 dec | Around the world, Medium | 67 Islands only | Australia is wider than the Moon | Sierra Leone, Gambia, Gabon, Rwanda |
| za 5 dec | The islands, Hard | 68 Europe | Reno is further west than Los Angeles | Montenegro, Albania, Zambia, Mexico |
| zo 6 dec | Everywhere, Legend | 69 Around the world (Finland: 109 jaar onafhankelijk) | The Pacific is bigger than all the land | Dominican Republic, Haiti, Panama, Liechtenstein |

Nieuw in de uitlegvideo's: de maan op ware grootte over Australië, en meer kleur op de kaart bij elke scène.

Captions: één tekst per post, kopiëren en plakken. Elke caption heeft **5 hashtags, altijd met #fyp**.

## Bronbestanden

- `roviko-shorts/data/w7.js` (vlaggen), `data/w7ex.js` (uitlegvideo's), `roviko-carousels/data/posts.js` 63–69
- Sjablonen: `src/w7-explain.js`, `src/w7-banner.js`, `src/w5-gtf.js` (?w=7), `src/w2-car.js` (?w=7)
- Stem: `python3 build/w5-voice.py <kokoro_dir> --week 7`; video's: `build/w7ex.sh`; bundelen: `python3 build/w7_pack.py`; captions in `build/w7_posts.py`
