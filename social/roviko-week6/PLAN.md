# Roviko contentweek 6 · ma 23 – zo 29 nov 2026

4 posts per dag, 28 in totaal. Per dag één map en één zip, met de posts in de volgorde waarin je ze plaatst.

## Elke dag

| Tijd | Post | Wat |
|---|---|---|
| 08:00 | **What flag is this?** (16 slides) | Paspoortstijl: 7 vlaggen, bij elk antwoord een stempel met het land in de vorm van de vlag en een feitje. |
| 12:30 | **Map challenge** (12 slides) | Drie opties per land (A, B of C); mensen zetten hun letters in de reacties. |
| 17:30 | **Roviko explains** (video) | Vernieuwd, zie hieronder. |
| 19:00 | **Flag twins** (5 slides) | De titel noemt de landen in een andere volgorde dan A, B, C, dus slide 1 verklapt niets. |

## Nieuw deze week

- **Banners als één set.** Alle banners hebben dezelfde opbouw: logo en datum bovenaan, de serie met een vaste kleur en icoon (rood = vlag raden, blauw = kaart, groen = uitleg, geel = tweelingen), het tijdslot ("POST 2/4 · 12:30"), een kop van twee regels, de post in hetzelfde kader en dezelfde knop eronder. Voor "What flag is this?" staat de vlag op de paspoortpagina in de banner, zodat alles licht en in dezelfde stijl is.
- **Uitlegvideo's, viraler:**
  - Nieuwe stem: een Amerikaanse mannenstem (Kokoro "am_michael"), iets sneller.
  - Een hook-kaart in het eerste beeld ("WATCH TILL THE END"), die ook de cover is.
  - Een voortgangsbalk bovenin.
  - Ondertitels woord voor woord, met het gesproken woord groen gemarkeerd.
  - Een camera die nooit stilstaat: vliegen met bewegingsonscherpte, langzaam inzoomen, een punch-in bij elk label.
  - Grote tellers die oplopen (bijv. "3.8 km", "14×", "$7.2 million").
  - "PLOT TWIST"- en "FUN FACT"-stempels met flits, schud-effect en een klap.
  - Roviko reageert mee: geschrokken bij de twist, juichend bij de getallen.
  - Meer geluidseffecten: swoosh bij elke cut, pop bij labels, tikken en kassa bij tellers, scratch bij de twist.
- **Nieuwe onderwerpen,** gekozen op "dat wist ik niet"-waarde.

## Per dag

| Dag | What flag is this? | Map challenge | Roviko explains | Flag twins |
|---|---|---|---|---|
| ma 23 | Europe, Medium | 56 Europe | Russia and the USA are less than 4 km apart | Serbia, Slovenia, Russia, Slovakia |
| di 24 | Africa, Hard | 57 Africa | Greenland is NOT as big as you think | Jordan, UAE, Sudan, Kuwait |
| wo 25 | Asia, Medium | 58 Asia | China is huge. It has ONE time zone | Bolivia, Ghana, Lithuania |
| do 26 | Central America & Caribbean, Hard | 59 The Americas | Islands split between countries | Sweden, Norway, Finland, Iceland |
| vr 27 | Around the world, Medium | 60 Islands only | Which country has the most neighbours? | Hungary, Italy, Bulgaria |
| za 28 | Central Asia & Middle East, Hard | 61 Europe | Dig straight through the Earth from Spain | Monaco, Malta, Indonesia, Poland (level 3) |
| zo 29 | Tiny Europe, Legend | 62 Around the world | Only 2 countries are doubly landlocked | Ivory Coast, Niger, Ireland, India |

Captions: één tekst per post, kopiëren en plakken. Elke caption heeft **5 hashtags, altijd met #fyp**.

## Bronbestanden

- `roviko-shorts/data/w6.js` (vlaggen), `data/w6ex.js` (uitlegvideo's), `roviko-carousels/data/posts.js` 56–62
- Sjablonen: `src/w6-explain.js`, `src/w6-banner.js`, `src/w5-gtf.js` (?w=6), `src/w2-car.js` (?w=6)
- Stem: `python3 build/w5-voice.py <kokoro_dir> --week 6`; video's: `build/w6ex.sh`; bundelen: `python3 build/w6_pack.py`; captions in `build/w6_posts.py`
