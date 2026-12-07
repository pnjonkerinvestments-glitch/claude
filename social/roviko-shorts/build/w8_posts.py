"""Content week 8 (7 - 13 Dec 2026): 4 posts a day. Captions ready to paste: English, exactly 5 hashtags, always with #fyp.
P1 What flag is this? (16 slides) · P2 map challenge with A/B/C (12 slides) · P3 Roviko explains (voiced reel) · P4 flag twins (5 slides)"""

DAYS = {
    1: ('ma-7-dec', 'MON 7 DEC'), 2: ('di-8-dec', 'TUE 8 DEC'), 3: ('wo-9-dec', 'WED 9 DEC'), 4: ('do-10-dec', 'THU 10 DEC'),
    5: ('vr-11-dec', 'FRI 11 DEC'), 6: ('za-12-dec', 'SAT 12 DEC'), 7: ('zo-13-dec', 'SUN 13 DEC'),
}
SLOTS = {'P1': ('What flag is this?', '08:00'), 'P2': ('Map challenge', '12:30'), 'P3': ('Roviko explains', '17:30'), 'P4': ('Flag twins', '19:00')}
MAPN = {1: 70, 2: 71, 3: 72, 4: 73, 5: 74, 6: 75, 7: 76}
MAPR = {70: 'Europe', 71: 'Africa', 72: 'Asia', 73: 'The Americas', 74: 'Islands only', 75: 'The Middle East', 76: 'Around the world'}
MAPE = {70: '🇪🇺', 71: '🌍', 72: '🌏', 73: '🌎', 74: '🏝️', 75: '🕌', 76: '🌐'}
GTFL = {1: 'Medium', 2: 'Hard', 3: 'Medium', 4: 'Hard', 5: 'Medium', 6: 'Hard', 7: 'Legend'}
GTFR = {1: 'Europe', 2: 'West Africa', 3: 'the Middle East and North Africa', 4: 'Central and East Africa', 5: 'around the world', 6: 'the islands', 7: 'all over Africa'}
TAGS = {
    'twins': '#fyp #flags #geography #flagquiz #foryou',
    'map': '#fyp #geography #maps #guessthecountry #quiz',
    'gtf': '#fyp #flags #guesstheflag #vexillology #quiz',
    'ex': '#fyp #geography #maps #learnontiktok #funfacts',
}
_P = {
    'D1P4': ('Madagascar, Benin, UAE or Guinea-Bissau? Name all 4 🔍\nA band on the side and two stripes. One of them disappeared for 15 years.\nComment your score 👇', 'twins', 'A band and two stripes.', 'Can you name all 4?'),
    'D2P4': ('Iran, Hungary or Tajikistan? Name all 3 🔍\nRed, white and green. One flag has the same words written on it 22 times.\nComment your score 👇', 'twins', 'Red, white, green.', 'Can you name all 3?'),
    'D3P4': ('Malawi, Kiribati or Antigua and Barbuda? Name all 3 🌅\nThree flags, three rising suns.\nComment your score 👇', 'twins', 'Three rising suns.', 'Can you name all 3?'),
    'D4P4': ('Trinidad and Tobago, Namibia, Saint Kitts and Nevis or Solomon Islands? Name all 4 🔍\nOne diagonal band, four countries.\nComment your score 👇', 'twins', 'One diagonal band.', 'Can you name all 4?'),
    'D5P4': ('Kenya, Angola, Eswatini or Mozambique? Name all 4 🛡️\nOne of these is the only flag on Earth with a rifle.\nComment your score 👇', 'twins', 'Four flags, four weapons.', 'Can you name all 4?'),
    'D6P4': ('Japan, North Macedonia or Kyrgyzstan? Name all 3 ☀️\nThree suns: 8 rays, 40 rays, or none at all.\nComment your score 👇', 'twins', 'A sun on red or white.', 'Can you name all 3?'),
    'D7P4': ('Equatorial Guinea, Belize or Lebanon? Name all 3 🌳\nThree flags with a tree on them.\nComment your score 👇', 'twins', 'A tree on the flag.', 'Can you name all 3?'),
    'D1P3': ('Only 3 countries on Earth are completely surrounded by one other country 🗺️\nAnd one of them has the highest lowest point in the world.', 'ex', '3 countries trapped', 'INSIDE another one'),
    'D2P3': ('China has 14 neighbours, more than any other country. Except one 🤯\nWatch till the end to see who is stuck in the middle.', 'ex', 'China has 14 neighbours.', 'So does RUSSIA'),
    'D3P3': ('In Panama, the sun rises over the Pacific Ocean 🌅\nAnd the canal runs the wrong way too.', 'ex', 'In Panama, the sun rises', 'over the PACIFIC'),
    'D4P3': ('Only 2 countries on Earth are double landlocked 🏔️\nTo reach the sea you have to cross two borders.', 'ex', 'Only 2 countries are', 'DOUBLE landlocked'),
    'D5P3': ('Indonesia is wider than the United States 🤯\nMore than 17,000 islands, over 5,000 km.', 'ex', 'Indonesia is WIDER', 'than the United States'),
    'D6P3': ('Brazil touches almost every country in South America. Except two 🇧🇷\nAnd one of its neighbours is France.', 'ex', 'Brazil touches almost', 'EVERY country here'),
    'D7P3': ('Europe and Africa are only 14 km apart 🌊\nAnd Spain has two cities in Africa.', 'ex', 'Europe and Africa are', 'only 14 KM apart'),
}
POSTS = {pid: (f'{cap}\n{TAGS[tag]}', l1, l2) for pid, (cap, tag, l1, l2) in _P.items()}
for d, n in MAPN.items():
    POSTS[f'D{d}P2'] = (f"Map challenge {n}: {MAPR[n]} {MAPE[n]}\nPick A, B or C for every country. Every answer comes with a fact.\n"
                        f"Comment your letters before you swipe 👇\n{TAGS['map']}", f'Map challenge {n}:', f'{MAPR[n]}. A, B or C?')
    POSTS[f'D{d}P1'] = (f"What flag is this? 7 flags from {GTFR[d]}, level: {GTFL[d]} 🏳️\nEvery answer gets a passport stamp and a fact.\nComment your score: __/7 👇\n{TAGS['gtf']}",
                        'What flag is this?', f'7 flags. Level: {GTFL[d]}')
