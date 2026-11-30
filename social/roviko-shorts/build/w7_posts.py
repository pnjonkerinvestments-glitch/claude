"""Content week 7 (30 Nov - 6 Dec 2026): 4 posts a day. Captions ready to paste: English, exactly 5 hashtags, always with #fyp.
P1 What flag is this? (16 slides) · P2 map challenge with A/B/C (12 slides) · P3 Roviko explains (voiced reel) · P4 flag twins (5 slides)"""

DAYS = {
    1: ('ma-30-nov', 'MON 30 NOV'), 2: ('di-1-dec', 'TUE 1 DEC'), 3: ('wo-2-dec', 'WED 2 DEC'), 4: ('do-3-dec', 'THU 3 DEC'),
    5: ('vr-4-dec', 'FRI 4 DEC'), 6: ('za-5-dec', 'SAT 5 DEC'), 7: ('zo-6-dec', 'SUN 6 DEC'),
}
SLOTS = {'P1': ('What flag is this?', '08:00'), 'P2': ('Map challenge', '12:30'), 'P3': ('Roviko explains', '17:30'), 'P4': ('Flag twins', '19:00')}
MAPN = {1: 63, 2: 64, 3: 65, 4: 66, 5: 67, 6: 68, 7: 69}
MAPR = {63: 'Europe', 64: 'Africa', 65: 'Asia', 66: 'The Americas', 67: 'Islands only', 68: 'Europe', 69: 'Around the world'}
MAPE = {63: '🇪🇺', 64: '🌍', 65: '🌏', 66: '🌎', 67: '🏝️', 68: '🇪🇺', 69: '🌐'}
GTFL = {1: 'Medium', 2: 'Hard', 3: 'Medium', 4: 'Hard', 5: 'Medium', 6: 'Hard', 7: 'Legend'}
GTFR = {1: 'Europe', 2: 'the Americas', 3: 'Asia', 4: 'Africa', 5: 'around the world', 6: 'the islands', 7: 'everywhere'}
TAGS = {
    'twins': '#fyp #flags #geography #flagquiz #foryou',
    'map': '#fyp #geography #maps #guessthecountry #quiz',
    'gtf': '#fyp #flags #guesstheflag #vexillology #quiz',
    'ex': '#fyp #geography #maps #learnontiktok #funfacts',
}
_P = {
    'D1P4': ('North Korea, Thailand or Costa Rica? Name all 3 🔍\nRed, white and blue stripes. Slide 3 shows the detail.\nComment your score 👇', 'twins', 'Red, white, blue.', 'Can you name all 3?'),
    'D2P4': ('Bosnia, Somalia or Micronesia? Name all 3 ⭐\nBlue and white stars, three countries.\nComment your score 👇', 'twins', 'Blue with white stars.', 'Can you name all 3?'),
    'D3P4': ('Tonga, Denmark, Georgia or Switzerland? Name all 4 ➕\nRed and white crosses. One of them fell from the sky.\nComment your score 👇', 'twins', 'Red and white crosses.', 'Can you name all 4?'),
    'D4P4': ('Latvia, Qatar or Bahrain? Name all 3 🔍\nOne of these is the longest flag on Earth.\nComment your score 👇', 'twins', 'Red, white, maroon.', 'Can you name all 3?'),
    'D5P4': ('Rwanda, Gambia, Gabon or Sierra Leone? Name all 4 🔍\nOne flag has a river running through it.\nComment your score 👇', 'twins', 'Green and blue stripes.', 'Can you name all 4?'),
    'D6P4': ('Mexico, Zambia, Albania or Montenegro? Name all 4 🦅\nFour flags, four eagles.\nComment your score 👇', 'twins', 'Four flags,', 'four eagles. Name all 4'),
    'D7P4': ('Liechtenstein, Haiti, Panama or Dominican Republic? Name all 4 🔍\nTwo of them once had the exact same flag.\nComment your score 👇', 'twins', 'Two of these once had', 'the SAME flag. Name all 4'),
    'D1P3': ('Alaska is the most northern, western AND eastern US state 🤯\nWatch till the end to see how.', 'ex', 'Alaska is the most', 'EASTERN state too'),
    'D2P3': ('Canada and Denmark fought over a tiny island for 38 years. With whisky 🥃\nAnd how it ended is even better.', 'ex', 'Canada and Denmark', 'fought a WHISKY war'),
    'D3P3': ('Spain has been in the wrong time zone since 1940 ⏰\nThat might explain dinner at 10 pm.', 'ex', 'Spain is in the', 'WRONG time zone'),
    'D4P3': ('Some countries have pieces stuck inside other countries 🧩\nIn one town, your front door decides your country.', 'ex', 'Countries stuck inside', 'OTHER countries'),
    'D5P3': ('Australia is wider than the Moon 🌕\nWe put them side by side, at the same scale.', 'ex', 'Australia is wider', 'than the MOON'),
    'D6P3': ('Reno is further west than Los Angeles 🤯\nAnd most of South America is east of Miami.', 'ex', 'Reno is further WEST', 'than Los Angeles'),
    'D7P3': ('The Pacific Ocean is bigger than all the land on Earth combined 🌊\nAnd the closest people to Point Nemo are in space.', 'ex', 'The Pacific is bigger', 'than ALL the land'),
}
POSTS = {pid: (f'{cap}\n{TAGS[tag]}', l1, l2) for pid, (cap, tag, l1, l2) in _P.items()}
for d, n in MAPN.items():
    POSTS[f'D{d}P2'] = (f"Map challenge {n}: {MAPR[n]} {MAPE[n]}\nPick A, B or C for every country. Every answer comes with a fact.\n"
                        f"Comment your letters before you swipe 👇\n{TAGS['map']}", f'Map challenge {n}:', f'{MAPR[n]}. A, B or C?')
    POSTS[f'D{d}P1'] = (f"What flag is this? 7 flags from {GTFR[d]}, level: {GTFL[d]} 🏳️\nEvery answer gets a passport stamp and a fact.\nComment your score: __/7 👇\n{TAGS['gtf']}",
                        'What flag is this?', f'7 flags. Level: {GTFL[d]}')
