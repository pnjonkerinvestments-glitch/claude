"""Content week 6 (23-29 Nov 2026): 4 posts a day. Captions ready to paste: English, exactly 5 hashtags, always with #fyp.
P1 What flag is this? (16 slides) · P2 map challenge with A/B/C (12 slides) · P3 Roviko explains (voiced reel) · P4 flag twins (5 slides)"""

DAYS = {
    1: ('ma-23-nov', 'MON 23 NOV'), 2: ('di-24-nov', 'TUE 24 NOV'), 3: ('wo-25-nov', 'WED 25 NOV'), 4: ('do-26-nov', 'THU 26 NOV'),
    5: ('vr-27-nov', 'FRI 27 NOV'), 6: ('za-28-nov', 'SAT 28 NOV'), 7: ('zo-29-nov', 'SUN 29 NOV'),
}
SLOTS = {'P1': ('What flag is this?', '08:00'), 'P2': ('Map challenge', '12:30'), 'P3': ('Roviko explains', '17:30'), 'P4': ('Flag twins', '19:00')}
MAPN = {1: 56, 2: 57, 3: 58, 4: 59, 5: 60, 6: 61, 7: 62}
MAPR = {56: 'Europe', 57: 'Africa', 58: 'Asia', 59: 'The Americas', 60: 'Islands only', 61: 'Europe', 62: 'Around the world'}
MAPE = {56: '🇪🇺', 57: '🌍', 58: '🌏', 59: '🌎', 60: '🏝️', 61: '🇪🇺', 62: '🌐'}
GTFL = {1: 'Medium', 2: 'Hard', 3: 'Medium', 4: 'Hard', 5: 'Medium', 6: 'Hard', 7: 'Legend'}
GTFR = {1: 'Europe', 2: 'Africa', 3: 'Asia', 4: 'Central America & Caribbean', 5: 'Around the world', 6: 'Central Asia & Middle East', 7: 'Tiny Europe'}
TAGS = {
    'twins': '#fyp #flags #geography #flagquiz #foryou',
    'map': '#fyp #geography #maps #guessthecountry #quiz',
    'gtf': '#fyp #flags #guesstheflag #vexillology #quiz',
    'ex': '#fyp #geography #maps #learnontiktok #funfacts',
}
_P = {
    'D1P4': ('Slovenia, Russia, Slovakia or Serbia? Name all 4 🔍\nSame three colours. Slide 3 zooms in on the detail.\nComment your score 👇', 'twins', 'Four flags, one look.', 'Can you name all 4?'),
    'D2P4': ('Kuwait, Sudan, UAE or Jordan? Name all 4 🔍\nAll four come from one flag from 1916.\nComment your score 👇', 'twins', 'Red, green, white, black.', 'Can you name all 4?'),
    'D3P4': ('Ghana, Lithuania or Bolivia? Name all 3 ⭐\nOne of these flags named a football team.\nComment your score 👇', 'twins', 'Yellow, green, red.', 'Can you name all 3?'),
    'D4P4': ('Iceland, Finland, Norway or Sweden? Name all 4 🇮🇸🇫🇮🇳🇴🇸🇪\nOne cross, four countries.\nComment your score 👇', 'twins', 'One cross,', 'four countries. Name all 4'),
    'D5P4': ('Italy, Bulgaria or Hungary? Name all 3 🇮🇹🇧🇬🇭🇺\nSlide 4: the flag that turned 229 this year.\nComment your score 👇', 'twins', 'Red, white, green.', 'Can you name all 3?'),
    'D6P4': ('Our most-watched post, level 3 😈\nMalta, Poland, Indonesia or Monaco: name all 4.\nComment your score 👇', 'twins', 'Our most-watched post,', 'level 3. Name all 4'),
    'D7P4': ('Niger, India, Ireland or Ivory Coast? Name all 4 🔍\nOrange, white, green, four ways.\nComment your score 👇', 'twins', 'Orange, white, green.', 'Can you name all 4?'),
    'D1P3': ('Russia and the USA are less than 4 km apart 🤯\nAnd one of the islands is called Tomorrow Island. Watch till the end.', 'ex', 'Russia and the USA', 'are 4 km apart'),
    'D2P3': ('Greenland is NOT as big as your map says 🧊\nAfrica could fit it 14 times.', 'ex', 'Greenland is NOT', 'as big as you think'),
    'D3P3': ('China is almost as wide as the USA, but it has ONE time zone ⏰\nAnd the winner has 12. Guess which country 👇', 'ex', 'China is huge.', 'It has ONE time zone'),
    'D4P3': ('Some islands are split between two countries. One is split between three 🏝️\nCan you name it before the end? 👇', 'ex', 'Islands split', 'between countries'),
    'D5P3': ('Which country has the most neighbours? It’s a tie 🤝\nAnd one country touches all of South America but two.', 'ex', 'Which country has', 'the most neighbours?'),
    'D6P3': ('If you dig straight down from Spain, you come out in New Zealand 🕳️\nWhere would you come out? 👇', 'ex', 'Dig straight through', 'the Earth from Spain'),
    'D7P3': ('Only 2 countries in the world are doubly landlocked. Can you name them? 🧐👇', 'ex', 'Only 2 countries are', 'doubly landlocked'),
}
POSTS = {pid: (f'{cap}\n{TAGS[tag]}', l1, l2) for pid, (cap, tag, l1, l2) in _P.items()}
for d, n in MAPN.items():
    POSTS[f'D{d}P2'] = (f"Map challenge {n}: {MAPR[n]} {MAPE[n]}\nPick A, B or C for every country. Every answer comes with a fact.\n"
                        f"Comment your letters before you swipe 👇\n{TAGS['map']}", f'Map challenge {n}:', f'{MAPR[n]}. A, B or C?')
    POSTS[f'D{d}P1'] = (f"What flag is this? 7 flags from {GTFR[d]}, level: {GTFL[d]} 🏳️\nEvery answer gets a passport stamp and a fact.\nComment your score: __/7 👇\n{TAGS['gtf']}",
                        'What flag is this?', f'7 flags. Level: {GTFL[d]}')
