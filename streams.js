// --- 1. AYARLAR VE MAPPING ---
let MY_DYNAMIC_API = typeof CONFIG !== 'undefined' ? CONFIG.MY_DYNAMIC_API : "";

// songToAlbumMap: song-map.js'ten geliyor (SONG_TO_ALBUM_MAP)
const songToAlbumMap = typeof SONG_TO_ALBUM_MAP !== 'undefined' ? SONG_TO_ALBUM_MAP : {};

const albumMetData = {
    "Justified": { year: 2002 },
    "FutureSex/LoveSounds": { year: 2006 },
    "The 20/20 Experience": { year: 2013 },
    "The 20/20 Experience \u2013 2 of 2": { year: 2013 },
    "Man of the Woods": { year: 2018 },
    "Everything I Thought It Was": { year: 2024 },
    "Orphan": { year: "Various" }
};

// ── YTD Baseline — yıl değişince sadece bu objeyi güncelle ────
const CURRENT_YEAR = new Date().getFullYear();
// https://web.archive.org/web/20260101224329id_/https://kworb.net/spotify/artist/31TPClRtHm23RisEBtV3X7_songs.html
const YTD_2026_BASELINE = {
    date: '2026-01-01',
    career_total: 16_687_312_167,
    tracks: {
        "6JV2JOEocMgcZxYSZelKcc": ["CAN'T STOP THE FEELING! (from DreamWorks Animation's \"TROLLS\")", 1997165198],
        "4rHZZAmHpZrA3iH5zx8frV": ["Mirrors", 1404622163],
        "4Lvc9SbPc0svm9TEoMgFzB": ["SexyBack (feat. Timbaland)", 1283973094],
        "1AWQoqb9bSvzTjaLralEkT": ["Rock Your Body", 949485070],
        "7Lf7oSEVdzZqTA0kEDSlS5": ["Cry Me a River", 743635610],
        "4NeOWqHmlrGRuBvsLJC9rL": ["My Love (feat. T.I.)", 667235675],
        "1LhMopPAallLeaeNutqbgS": ["Say Something (feat. Chris Stapleton)", 562371672],
        "4ZrEjG3Vef85NTve8ptC9Q": ["What Goes Around.../...Comes Around (Interlude)", 550091404],
        "0wbDgMuAoy7O7pL3a69uZx": ["Give It To Me", 471587284],
        "1oHClQEgDmmbcEx12Kc5nZ": ["4 Minutes (feat. Justin Timberlake & Timbaland)", 469728383],
        "48td6xvpokdYwvbl3JIiXP": ["Love Never Felt So Good", 436341531],
        "6kfQDanT6Buh4Wu73ghbav": ["Ayo Technology", 388645139],
        "37jTPJgwCCmIGMPB45jrPV": ["Holy Grail", 378980701],
        "7IhsLJMqdxoo7YAZjaSMru": ["Dead And Gone", 315775819],
        "6vt0I1cw1YmAIKDJvHVIM5": ["Suit & Tie (feat. JAY-Z)", 287653213],
        "1MBM7CyZbwJpVbbZJnHHRg": ["Summer Love", 276004796],
        "0aj2QKJvz6CePykmlTApiD": ["Señorita", 238919223],
        "2DHc2e5bBn4UzY0ENVFrUl": ["Carry Out (Featuring Justin Timberlake)", 235999425],
        "7xvqJlCB4eStxxMjFJyYuo": ["True Colors", 209699774],
        "463PQggkmk5tTw8ug0ahOX": ["The Other Side (from Trolls World Tour)", 189469777],
        "4HSAJpNocVNJbwbQvtCMdO": ["Signs", 168780778],
        "5lfWrciYtohtIMVDVZd0Rf": ["Stay With Me (with Justin Timberlake, Halsey, & Pharrell)", 159831181],
        "64WL36LvfiLGQJIDqLPAwB": ["Selfish", 152257794],
        "4sQmCQUZcnBPaVm4dEUKv7": ["CAN'T STOP THE FEELING! - Film Version", 136996989],
        "6W2Ef5Ph6ILTUAedoQ3QIv": ["Like I Love You", 130249781],
        "5ZpjODX6OH1xZs3AOewTO6": ["Filthy", 126475446],
        "1bHnRc60O1N0l3PbHjaKyK": ["Better Place (From TROLLS Band Together)", 121159121],
        "1JY9hsqLWZ3JB3K39Ve1xF": ["True Colors - Film Version", 108384944],
        "1QvPIlDwzql2ub5MCyYa78": ["September - from DreamWorks Animation's \"TROLLS\"", 105705858],
        "6ToFxXRBtl5TJFEyIoYK3f": ["Mirrors - Radio Edit", 105110594],
        "2986J0T5CGwJGY3aqgANtE": ["Hair Up", 100101096],
        "7xdmTEHRbgQuLR8KpRLLnn": ["Love Sex Magic (feat. Justin Timberlake)", 93111584],
        "2wZTnl0pPFr3HBcyXfOaVJ": ["Until The End Of Time (with Beyoncé)", 90310659],
        "2zpQ30BpR6teeCeivQoo5p": ["Motherlover", 85433935],
        "62cYasTwBy6Y7pstdSTmHu": ["LoveStoned / I Think She Knows Interlude", 85094017],
        "0mjYtnWmbZm5WrAwn4P7yD": ["Bounce - Album Version (Edited)", 80022415],
        "4pEaGoTSSU7YKu4hqor9Na": ["Drink You Away", 78521283],
        "5mIqtDBiw3rqMxsJc4UVM6": ["TKO", 78032539],
        "3qaHzxjNtFU7QiEuhGx70x": ["Sin Fin", 74503762],
        "0R03f3Axt495bkgGhivLEe": ["What Goes Around...Comes Around - Radio Edit", 69710685],
        "7ELtAKka2YiZRclp70wZ6F": ["Better Place (Family Harmony)", 64290379],
        "773hekg7UEdbGvv3lJ3CmV": ["Pusher Love Girl", 58673545],
        "3nB82yGjtbQFSU0JLAwLRH": ["Not a Bad Thing", 57619455],
        "0a4ZGSRZOgspQy2HYzU82l": ["Take Back the Night", 56565715],
        "6jT85s2dZ55HBqjXYi2rfI": ["Supplies", 56038700],
        "2mHw0KoEyDw8Yaw3yPoke6": ["3D (Justin Timberlake Remix)", 54906908],
        "4dNKAlFAjUqelFX5ganK7Y": ["Perfect", 52601021],
        "3KnLHwhRhJGuQM822JVSoI": ["Morning Light (feat. Alicia Keys)", 50041823],
        "3IxRWXccxjVsUjyQZnKqYa": ["What U Workin' With?", 48996371],
        "02xkg0KUfiytfbnwAevy1p": ["BroZone's Back", 47101614],
        "4mQVHEjrnuUd7G5IVhSYTk": ["Suit & Tie (feat. JAY Z) (feat. JAY-Z) - [Radio Edit]", 46676572],
        "79MOydAvZYm8nyyzd6fiVi": ["Tunnel Vision", 45768476],
        "4KTU5aa5s547f1JF5DImhF": ["Man of the Woods", 44633023],
        "4CfYxSs4Dr8KWORCmN3hom": ["That Girl", 44342046],
        "7z0JDE4w67HXt5lEWsU2Hj": ["Strawberry Bubblegum", 40493365],
        "365CXcD4ijaTLbhfaDrlfw": ["Trolls 2 Many Hits Mashup", 37821661],
        "4YLtrBhzjsI2LT6ybXQHeD": ["SoulMate", 36050884],
        "1bxa0TPdBMHPeZFHe0adCw": ["Don't Slack (from Trolls World Tour)", 35388421],
        "0ZjmrnH5Uh4WD1L29NTcUs": ["Just Sing", 35134009],
        "60VtX59NsRINDnObbDtH7G": ["Dick In A Box", 34646767],
        "4IXfh4oDXz88MnB9NihplU": ["Chop Me Up (feat. Timbaland & Three-6 Mafia)", 33633586],
        "1mo8r5EwAfNElDFOQNgcQ8": ["Trolls Wanna Have Good Times", 33171499],
        "3qYCfox9txQoEQAG0mbwd5": ["FutureSex / LoveSound", 32214260],
        "5P2VkMhz1Rod5OAbxsplgr": ["Drown", 31790031],
        "7I7EnQnVJH1uSJ0cSQKPuu": ["Don't Hold the Wall", 31069845],
        "6fvqvUQr12qghH4N8gpAch": ["Believe (feat. Justin Timberlake)", 30623899],
        "2AobDJxjDp5TbxGdR3JGen": ["Let the Groove Get In", 30468613],
        "0WlyAqDjzGdxVtwRTQkm5q": ["Losing My Way", 30019563],
        "21vLEEtCTBS6fxw1TuPJAy": ["It Takes Two", 29938861],
        "139tsLjqIp7RJo22lAaTPs": ["Just Sing (Trolls World Tour)", 29788583],
        "7H26V1eqId2OhZbLdFtqlP": ["Until the End of Time", 28341171],
        "0Yoeisa38KqsDNnDywPVlM": ["Winner (feat. Justin Timberlake & T.I.)", 27220573],
        "06aFFobYGQNlyqXcEmYPSm": ["Blue Ocean Floor", 26425956],
        "1RUubW9fHtIYwjl588PrhZ": ["Brand New (with Justin Timberlake)", 26166079],
        "5orUhwRVuVCtRYxg3FzidD": ["3-Way (The Golden Rule)", 24853796],
        "7GfhZZq8plOVTeqsDMbftc": ["Higher Higher", 23903460],
        "0MBRKCgePXewM1iBQiPn7Q": ["Keep Going Up (with Nelly Furtado & Justin Timberlake)", 23434142],
        "1vMuSYlp2Im8Gpj6JxRJfj": ["Medley: Let Me Talk to You / My Love (feat. T.I.)", 23318707],
        "5nXCPrnVY5MGaCIjOw6IrA": ["Give It To Me", 22814134],
        "1KAhsLqLYiqCZ1G8ljKDtB": ["Midnight Summer Jam", 22726501],
        "03GJyQfnhwq8f4NK5sOxO5": ["Medley: Summer Love / Set the Mood (Prelude)", 22359860],
        "7xxEK0MQvkME1LSS2cIW7R": ["Spaceship Coupe", 22333155],
        "7AZiiOuTA8WPWJ7vEdFmue": ["Let's Get Married", 21917426],
        "5mSVnabiC2NDVIGfW3Znc4": ["Parent Trap (feat. Justin Timberlake)", 21600617],
        "4FcvYEVtmB0UuIPbdzwqsH": ["Cabaret (feat. Drake)", 21439800],
        "7dBT63cDF9a76fAJyvRXCT": ["No Angels", 20179688],
        "3uAPRSXcJo3kgdFWAQjy1R": ["Family", 19903470],
        "0tsiZxE0FnaganbRLQx5Ru": ["Murder (feat. JAY-Z)", 19787988],
        "2G2U56mtnq7zRLNEjv3QZK": ["Perfect for Me", 18383108],
        "6GZLkw95zCwYmLEFMcFBmh": ["Breeze Off the Pond", 18077265],
        "7AzunAhx3JfoHxYS5N6KVx": ["TKO (Black Friday Remix) (feat. J. Cole, A$AP Rocky & Pusha T)", 17914144],
        "62xFtXfi1MpX9Mqyv4rZzl": ["It's All Love", 17542523],
        "3mNfKVgSiejiZYmFRVjNbQ": ["Montana", 17099096],
        "13KLgTgYlAw8uABDLJsOsQ": ["Amnesia", 16437280],
        "7sFV6eCWpWPjazh5nyLwka": ["You Got It On", 16409096],
        "6mMXHtmyjORXfbZk87csDk": ["Gimme What I Don't Know (I Want)", 15846416],
        "6DyMrh39uJ04o3S1uZdpg4": ["Give It To Me - Sped Up Remix", 15769692],
        "2nkgheWHUUB3iuxX0CP183": ["Better Days", 15738296],
        "249c7UYQRwLb8tUykq8IwX": ["Sauce", 15677451],
        "1a8051h021Rfl01OhAjjV6": ["Wave", 15604808],
        "6zkOYq38NO7KNnufE0MuQo": ["Damn Girl (feat. will.i.am)", 15386002],
        "7BukHDlNfu4Ql7NATH6YIz": ["My Style", 15176792],
        "1iebvc2gYV8wni1jana3Uk": ["(Oh No) What You Got", 14643029],
        "01r1q2OykW2e3L17kB5bi3": ["Last Night", 14281209],
        "0Gasl1wiqhENYa8RskLpPw": ["(Another Song) All Over Again", 13983318],
        "1xs5R1koW93bXtXD2s59nR": ["ICU (with Justin Timberlake) - Remix", 13645256],
        "0qpCwx9VYn7yR3d3YdT5Wd": ["Take It From Here", 13437095],
        "3jthkYuDqzNeybhSlJ6a91": ["Only When I Walk Away", 13283371],
        "7Bt9Bkeyo0Ch7SEhyMxtVf": ["Flannel", 12962286],
        "2zgixZ9dKXRTYaDlbKWcqO": ["True Blood", 12550698],
        "58SAJo2ZxqMirQl41CHCN6": ["Paradise (feat. *NSYNC)", 12244745],
        "7uyUXNyOEJUkYV3LbcHeow": ["Livin' Off the Land", 11947782],
        "5GrXtQYnHaS8UE4rXDqyO0": ["Young Man", 11738927],
        "5Gq7IN29DbgUO8Ris1TZKl": ["Sexy Ladies", 11584097],
        "6VjGPadARCQTjvpEGXbIOY": ["Love Train", 10390247],
        "3HaW1TqoBUrTwEYmtguKTa": ["Dress On", 10210123],
        "5ltBz3a5wh9IWwdhBaHu4j": ["The Hard Stuff", 10040478],
        "1A3HUsPzNcHSpZdNIGH1oH": ["Hers (interlude)", 10000313],
        "1JY6MRKWYcwGFuoigKpIHY": ["The Woods (feat. Justin Timberlake)", 9631053],
        "0TAvqTEYJoXRnt12oNN4MG": ["The Other Side (from Trolls World Tour) - Oliver Heldens Remix", 9365236],
        "6fS0rs4tiEgBMEB2Ln586G": ["LoveStoned / I Think She Knows - Radio Edit", 9178134],
        "6psdUDK8ojdMj563fniLfm": ["Release", 9034617],
        "0q7z99dIbw37rabJtGBZt5": ["Work It", 8843892],
        "3hsyh6h2KU3VNFYPHBUXlm": ["Holiday", 8716159],
        "39q69v4D15oSshBmlJrkmW": ["Set the Mood Prelude / Until the End of Time", 8647218],
        "5r757MKjSoampJi977D1QO": ["Nothin' Else", 8609794],
        "0uxjxRAqlPEUwQh9db0pCP": ["My Kinda Girl", 8362280],
        "7EyPlDGPpC3AErzZqTV15w": ["F**kin' Up The Disco", 8263447],
        "3Z3d5npIzC9isxeMksTbGL": ["Say Something (feat. Chris Stapleton) - Live Version", 7804932],
        "3DxnAINrl5zqnOtC78QBzq": ["Medley: Sexy Ladies / Let Me Talk to You (Prelude)", 7581891],
        "5kITa8Gs3YfGesjUq6vraw": ["JUST BE (feat. Justin Timberlake)", 7368938],
        "3vtl3lgLp9vAABODZv6JPy": ["Technicolor", 7012006],
        "75oCWawRGfinrrZuuYiKoP": ["Give It To Me - Instrumental", 6825205],
        "547DBSmURHs1EjJlC4zviI": ["Still On My Brain", 6753578],
        "1EEwfP7Trp1E52C40kCWcc": ["Let's Take A Ride", 6409911],
        "5DIkmpzdunkmEo8yNukpJG": ["Liar (feat. Fireboy DML)", 6332286],
        "0wGlWyLEXXjeBTpNIPFii0": ["Together Now", 6324380],
        "3rPDcjQNtOK0gey9Gu1tZ2": ["Body Count", 6253082],
        "09N8D0V8rZm1JEOmNYKrKr": ["Never Again", 6217779],
        "0Uylze4Tm90D2PnV5MhJkw": ["Flame", 6178826],
        "4JPUczRPGOplT9NzidyNYv": ["Play", 6175558],
        "5ZV3eCXf2VOjx3UezDke4i": ["Memphis", 6050109],
        "6S8hzeDFZmsJbQCO3w97Zz": ["Stay With Me (Part 2) (with Justin Timberlake, Halsey & Pharrell)", 5689250],
        "09xqp9eObeCLsRfyHadWow": ["Sanctified (feat. Tobe Nwigwe)", 5609952],
        "0StBfgNFZONIgSDSAdkW8s": ["Innocent", 5329202],
        "7FH61sH4WlBrYWzGPvWERj": ["The Other Side (from Trolls World Tour) - Ovy On The Drums Remix", 5281544],
        "44FZ6TP6a75s7eU62nHBZ3": ["(And She Said) Take Me Now", 5234936],
        "7EfyuEF9QHZbh9vrOtIaXk": ["Infinity Sex", 5165848],
        "4CH3LNUhH2v5lUpAk4SDoI": ["My Favorite Drug", 4845763],
        "3hKp94BXUs5r7xBF3lEkhP": ["Imagination", 4631246],
        "5b7bLfTz2AtmfKdF1BQHxs": ["Love & War", 4602421],
        "39Fp08QFko8zyYjNbuhJJf": ["Falling Down (feat. Justin Timberlake)", 4542882],
        "2aO1wo2q6I5WNIT4cqqgDb": ["Right For Me", 4511736],
        "29y7SefBsoyZNRtaTp6PUd": ["Can't Believe It Remix (feat. Justin Timberlake)", 4447093],
        "0qLljKHqotNMhwfbGbqLxc": ["Sexy Ladies (feat. 50 Cent) - Remix", 4427829],
        "0YInrpVFC85pWh0xLzYbEx": ["LoveStoned / I Think She Knows - Tiësto Remix", 4393280],
        "1PYPXNQxVceSkvTv1niwDa": ["So", 4178123],
        "66LTNuQSnUtPGxvZdv1Num": ["The Holla-Day For You", 3984405],
        "369m6KUvZ2ANGGYn41AneD": ["Rock Your Body - Paul Oakenfold Mix", 3962843],
        "6GFAI795uiBVoAdvAtWo5J": ["Double-Down Speed Round", 3781245],
        "4rpUSdGK2WBF9TpQ1Oaquj": ["What Lovers Do", 3570527],
        "13HiWKJ4hcGhzPsyuhNWgq": ["Electric Lady", 3451862],
        "1sYEmRdY9jBL4SKnQKd74m": ["Alone", 3323527],
        "2xBuDQ5M3YDyiQXhoIr41B": ["SexyBack (feat. Timbaland) - Linus Loves Remix (Edit)", 3273001],
        "38lNQQzolUE5hjDI73ndCX": ["Blindness", 3199197],
        "4tTa7wGEbHjXygPpxlpSPW": ["Gone", 3133684],
        "4dIsN2guSspjBWvvgSCZ2s": ["Conditions", 3108383],
        "4HI18tq5IScHJDkP3dG8Pq": ["TKO - Radio Edit", 2937861],
        "7x94lS0k2NFInyHEO1DAyg": ["SexyBack (feat. Missy Elliott & Timbaland) - DJ Wayne Williams Ol' Skool Remix", 2717342],
        "5IqInwwsuETolsprfOFwzR": ["Love Never Felt So Good - DM CLASSIC RADIO MIX", 2715502],
        "6PfXAlQQ9S8sas54JYre3G": ["I'm Lovin' It", 2663176],
        "0LKsKNbx1NhGRzGSVBHH1F": ["Signed, Sealed, Delivered (I'm Yours)", 2633485],
        "7ndgCDgbDloPWzSScLxO7a": ["One of Those Stories", 2483827],
        "1RHZ8N3GgdHve35MjjaKiB": ["Love Never Felt So Good - DM-FK CLASSIC TRIBUTE MIX", 2424738],
        "6dbiDALMmGMwVJDwMbmJ5H": ["Floatin' (feat. Justin Timberlake & will.i.am)", 2303364],
        "1CtvmX33OzZakoFD2eEQPz": ["History of Rap (feat. Justin Timberlake)", 2076703],
        "1GBtvDSR3e5D5GJAYIYhEc": ["Better Days - Live", 1982037],
        "25NkcT7TmouX0WL0cNWDmS": ["Señorita - Radio Edit", 1899542],
        "1l8NNLlT7U4TK6lYMmbFWS": ["SexyBack (feat. Timbaland) - Pokerface Remix", 1808062],
        "2EuUGWDQgEIshii7eAe7Yn": ["Love Sex Magic (feat. Justin Timberlake) - Jason Nevins Sex Club Radio Mix", 1793659],
        "3LJFrhEj9PV2sXRuBBjLSv": ["Cry Me A River - Dirty Vegas Vocal Mix", 1781286],
        "6fkNie9Htv9m10v4AVmJxv": ["LoveStoned / I Think She Knows - Justice Remix", 1753767],
        "34mVMU0haBu1EDZdocO3d3": ["What Goes Around...Comes Around - Sebastien Leger Remix (Radio Edit)", 1546688],
        "20jOsMIRxEw7FP6YwQBC8E": ["My Love - Steve Angello & Sebastian Ingrosso Mix", 1319393],
        "2xbXGBWnBUB8UwaO7WCfUz": ["Together Now - TROLLS Holiday in Harmony", 1269338],
        "44zeGd2u45Ih2y91DNm2Cr": ["My Love - Paul Oakenfold Radio Edit", 1262294],
        "5Jjdx7PGSQ5ZqKJSxRgs9m": ["You’ll Be There (with Justin Timberlake)", 1253537],
        "5SuuMj9wyCefIhtAiGwqpy": ["Temerity", 1240791],
        "1lFy7Wy8KzUYIDyIuWpQWA": ["It's Just Its Nature", 1237415],
        "0jV7KEVoBHGMuXxSiOPghx": ["She Likes the Rain", 1206063],
        "5CORNAMvxPl6uCikCsq1Ei": ["What Goes Around...Comes Around - Instrumental", 1195779],
        "3I1iAdgSIR0HvDRVXmQ2RC": ["The Shit", 1158531],
        "16QhdkYz0dVCRCpD5altlr": ["Give It To Me (Laugh At Em) Remix", 1157252],
        "7bKCVaVXZghGIJeTpxHuti": ["SexyBack (feat. Timbaland) - Linus Loves Remix", 1147345],
        "6Hd8Lb2nxObpvWUk1KJbKs": ["Loose Ends - Album Version (Edited)", 1116959],
        "2TaiR6M52KpXFixqUcYbv2": ["Release - Album Version (Edited)", 1109860],
        "4r8O8EtCwcr4a5E7nMFPCn": ["Boutique In Heaven", 1050871],
        "3veLgkblb1PumDfpaOZUUH": ["Like I Love You - Basement Jaxx Vocal Mix", 1032597],
        "6fJ0JLbEYWFvuR6m9siWnQ": ["Shades", 1018861],
        "3F0rUk4uzRRkpeKTioidOA": ["Rock Your Body - Sander Kleinenberg's Just In The Club Mix", 990579],
        "16iTFWBvDfUKqC22bmZigz": ["That We Matter", 941779],
        "3UC8vzNi4oELxLnEBhT0SM": ["I Designed It", 939433],
        "3VLN518tJqkt9ssNUalspi": ["T-Bup", 907537],
        "20DJ04USrTcfez2O208WLe": ["Señorita - Num Club Mix", 896059],
        "3Wi8YXCocZljlPAINe0Vqe": ["I'm Sorry", 884125],
        "1JFeZSazt9XiyT2Pnusnm3": ["Pajamas", 866155],
        "3Gc8BMOwC8usgUcIKMe8Hl": ["The Only Promise That Remains", 798584],
        "7txHCetvxNJeJzATqI0NBc": ["The Journal", 798369],
        "6DP0F7BkKS2oFNx1iPc6HM": ["The Detritus", 786547],
        "3tnaEuvez9UIOuAZ8VSnQB": ["A Phenomena", 754560],
        "66sNSzsGcTCmOE676ewSG0": ["The Munchies", 727193],
        "15bYoyXunRDOJRNSwEv0r0": ["Wink and a Mug", 721632],
        "0h1uYPgv4oW8YzYhLB3rnb": ["My Love (feat. T.I.) - Ibiza Is Burning Radio Edit", 705975],
        "6vwT00ziPQrnuiPU3zOrWk": ["It's a Raft", 694296],
        "6gSKDFZFYGKcwdPXQhQHfl": ["As Dreamers Do", 694106],
        "5DU3rpBehYnsZZX9nHpTzj": ["As Dreamers Still Do", 693855],
        "2Osi92TGv9RrttG4WB5qOW": ["Treads", 684736],
        "2rjq6lZ4C6XyeTBR8XWrU6": ["The Ballad of David Pearlman", 680873],
        "759Kh9ltiV6DoANJOMvmEv": ["4 Minutes (feat. Justin Timberlake & Timbaland) [Bob Sinclar Space Funk Edit] - 2022 Remaster", 679775],
        "0zLAjn50Tax4Wu8ch4t1cS": ["The Whole World is Crazy", 670189],
        "1yGFj2Npn2pPSLwCjtgYLL": ["The Nature (feat. Justin Timberlake)", 663350],
        "0skGOyaQfhNnW8P19Tmeie": ["She Was...", 654180],
        "3oGMFp6C39OI7NQZ2udVSy": ["Like a Hurricane", 642369],
        "08AUnsfZH29IYesfRILdot": ["Now We Just Need Some Help", 636558],
        "5SwxDD2Koe5WFilKD75fdP": ["Love Never Felt So Good - DM EPIC DUB MIX", 598841],
        "2rXovB7Zco7nc3nTHXKJoh": ["My Love (feat. T.I.) - Instrumental", 582662],
        "1cgfzgo5SOFJQ5SaATPuVW": ["The People that Left a Mark", 577414],
        "66SALDUR3QX5OQMixTIS4V": ["Really Something", 569378],
        "4zqQwqfJ0flnfjAJY7A65c": ["We'll Make It", 549084],
        "1gJ6GmW6fLbFeS34rshgON": ["My Style - DJ Premier Remix", 546573],
        "3PvZ6Lcj7qYtMhhT9962nV": ["It's Just Our Story", 545317],
        "4mfTJE94p31bxmHdbdR0Ma": ["SexyBack (feat. Timbaland) - Armand's Mix", 502989],
        "4XxsLjUI46DLiijRYb5VMe": ["Work It - Album Version (Edited)", 477581],
        "19TDe67uWLsz0lQ1eeuKuY": ["What Goes Around...Comes Around - Junkie XL Small Room Mix", 446295],
        "4Mmrd7l1g6328lGl7xVyPI": ["Family - Demo", 422600],
        "4RRLDVHXVGvtWytIQr0J6V": ["What Goes Around...Comes Around - Paul van Dyk Club Mix", 363697],
        "5xF206bEk7nXbgrJVs0fo5": ["Bounce - Instrumental", 312479],
        "2KbPauJ1zCKHmdPUnfP90O": ["What Goes Around...Comes Around - Mysto & Pizzi Main Mix", 309369],
        "6JXyYVlbMgmDxJovjREsAU": ["Get Out", 303890],
        "2jPDxnupAc2AYeUtLwFZWM": ["My Love (feat. T.I.) - Linus Loves Remix", 300096],
        "5r2g5UiPQfUECwPgXNBqfk": ["Work It - Copenhaniacs Remix", 288659],
        "3zTU04mYmOmGiBBYW1Afj0": ["LoveStoned/I Think She Knows - Don Zee Remix - Radio Edit", 243808],
        "4xb4P1z9yieoHp3UTKtiUK": ["My Love (feat. T.I.) - Ibiza Is Burning Mix", 239844],
        "36Tv8cgjqoilVCSaiZZMwT": ["What Goes Around...Comes Around - Quentin Harris Mix", 192683],
        "1d299Xu77BNefnRtrZ4r6k": ["Sanctified (feat. Tobe Nwigwe)", 186628],
        "6D7DBoDFoJ76VLVtDwa7CR": ["LoveStoned/I Think She Knows - Don Zee Remix", 186140],
        "7GlceNdQ4wwQSc9F1GM9Cz": ["What Goes Around...Comes Around - Junkie XL Big Room Extended Mix", 185424],
        "3nPrXnPx0jKRH2FVm82UJx": ["Falling Down (feat. Justin Timberlake) - Radio Edit", 184334],
        "1bhDI3FxYjtvJZ0z6Bumx4": ["SexyBack (feat. Timbaland) - Tom Novy Ibiza Dub", 176674],
        "0ICPCqK5g3zagynFkt1jDX": ["LoveStoned/I Think She Knows - Matrix & Futurebound Extended Remix", 151552],
        "72Y2HKafWKIILRju52I2Fo": ["LoveStoned/I Think She Knows Interlude - Femi Fem & T-Money Funketeria Mix - Extended", 143956],
        "2IN4LfVxAojbiLkDQDF0in": ["Until The End Of Time (with Beyoncé) - Julian Bunetta Remix", 140978],
        "07jZ913FZCUkclf87PaUsF": ["Love Sex Magic (feat. Justin Timberlake) - PokerFace Club", 132020],
    }
};
const januaryTotals = new Map();
for (const [title, total] of Object.values(YTD_2026_BASELINE.tracks)) {
    const key = normalizeKworbTitle(title);
    januaryTotals.set(key, (januaryTotals.get(key) || 0) + total);
}

// ── Modül Durumu (Sort + Cached Data) ─────────────────────────
let _tracksData   = [];   // { title, total, daily, real7d, real7dEst, real30d, real30dEst, ytd }
let _albumsData   = [];   // { id, year, total, daily, real7d, pctDaily }
let _jtTotalDaily = 0;
let trackSort = { col: 'total', asc: false };
let albumSort = { col: 'total', asc: false };
let _trackSearchQuery = '';

window._trackSearch = function(val) {
    _trackSearchQuery = val.trim().toLowerCase();
    renderTracksTable();
};

const eraColors = {
    "Justified": "#5dade2", "FutureSex/LoveSounds": "#e74c3c",
    "The 20/20 Experience": "#fce98a", "The 20/20 Experience \u2013 2 of 2": "#c0962e",
    "Man of the Woods": "#ca6f1e",
    "Everything I Thought It Was": "#f39c12", "Orphan": "#bdc3c7"
};

const albumCovers = {
    "Justified": "assets/justified.jpg", "FutureSex/LoveSounds": "assets/fsls.jpg",
    "The 20/20 Experience": "assets/the20.jpg", "The 20/20 Experience \u2013 2 of 2": "assets/the20pt2.jpg",
    "Man of the Woods": "assets/motw.jpg",
    "Everything I Thought It Was": "assets/eitiw.jpg", "Orphan": null
};

// --- 2. YARDIMCI FONKSİYONLAR ---

// Renamed recordings and reissued Spotify IDs in the December Kworb table.
const januaryIds = new Map([
    ['2KJNLv7wty3DYz8hT0J1Up', '0wbDgMuAoy7O7pL3a69uZx'],
    ['2Anhf9xlNAdYxOIuSiP2Vb', '5nXCPrnVY5MGaCIjOw6IrA'],
    ['2p3kcHZccLax2ANALiZ3sS', '4XxsLjUI46DLiijRYb5VMe']
]);
const januaryAliases = new Map([
    ['bounce', '0mjYtnWmbZm5WrAwn4P7yD'],
    ['3d - justin timberlake remix', '2mHw0KoEyDw8Yaw3yPoke6'],
    ['loose ends', '6Hd8Lb2nxObpvWUk1KJbKs'],
    ['give it to me (laugh at em) - remix', '16QhdkYz0dVCRCpD5altlr']
]);
function getTrackYTDBaseline(title, spotifyId) {
    const key = normalizeKworbTitle(title);
    // Kworb now reports one combined Sanctified row.
    if (key === 'sanctified (feat. tobe nwigwe)') return januaryTotals.get(key);
    const id = januaryIds.get(spotifyId) ?? spotifyId;
    return YTD_2026_BASELINE.tracks[id]?.[1] ?? januaryTotals.get(key)
        ?? YTD_2026_BASELINE.tracks[januaryAliases.get(key)]?.[1] ?? null;
}

function fmtNum(n) {
    return Number(n || 0).toLocaleString('en-US');
}
function fmtDelta(n) { return '+' + fmtNum(n); }

function getYTDDaysElapsed() {
    const start = new Date(`${CURRENT_YEAR}-01-01T00:00:00Z`);
    const now   = new Date();
    return Math.max(1, Math.round((now - start) / (1000 * 60 * 60 * 24)));
}

// Sadece monthly listeners icin kompakt format ("53.8M" gibi)
function formatCompact(n) {
    if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B';
    if (n >= 1_000_000)     return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (n >= 1_000)         return (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
    return Number(n || 0).toLocaleString('en-US');
}

function formatMilestone(target, daysLeft) {
    const targetText = target >= 1_000_000_000
        ? (target / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B'
        : (target / 1_000_000).toFixed(0) + 'M';
    
    if (daysLeft === null || isNaN(daysLeft) || daysLeft <= 0) {
        return `<span style="color:#555;">N/A</span>`;
    }
    
    let timeText;
    if (daysLeft > 365) {
        const yrs = (daysLeft / 365).toFixed(1);
        timeText = `in ${yrs}y`;
    } else {
        timeText = `in ${daysLeft}d`;
    }
    return `<span style="font-weight:600;color:#d4a853;">${targetText}</span> <span style="font-size:0.75rem;color:#aaa;">(${timeText})</span>`;
}

function animateValue(obj, start, end, duration, prefix = "") {
    if (!obj || isNaN(end)) return;
    // Arka plan sekmesinde requestAnimationFrame hiç tetiklenmiyor → sayaç
    // "Calculating..." yazısında donup kalıyordu. Görünmüyorsa direkt son değeri yaz.
    if (typeof document !== 'undefined' && document.hidden) {
        obj.innerHTML = prefix + Math.floor(end).toLocaleString('en-US');
        return;
    }
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = Math.floor(progress * (end - start) + start);
        obj.innerHTML = prefix + current.toLocaleString('en-US');
        if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
}

function getTrueDailyAverage(dailyStreams) {
    const today = new Date().getDay();
    const dataDay = today === 0 ? 6 : today - 1;
    const dayWeights = { 0: 0.85, 1: 0.90, 2: 0.95, 3: 1.00, 4: 1.05, 5: 1.15, 6: 1.10 };
    return dailyStreams / dayWeights[dataDay];
}

// Bir track snapshot'ta YOKKEN büyümesini tahmin ederken kullanılan günlük tavan.
// Hiçbir JT parçası gerçekte günde ~600k'yı geçmez (CSTF ~541k). Bu tavan, Neon/Kworb'dan
// gelen tek seferlik zehirli `daily` değerlerinin (çok günlük boşluk, count düzeltmesi,
// estimate↔gerçek geçişi) yıl sonu projeksiyonunu milyarlara fırlatmasını engeller.
const MAX_TRACK_DAILY_EST = 1_000_000;

// Kworb'da aynı başlıklı birden fazla satır olabiliyor ("* Give It To Me" gibi).
// Snapshot tarafında bunlar tek anahtarda toplandığı için, karşılaştırmadan önce
// canlı listeyi de aynı şekilde toplamamız gerekiyor — yoksa delta 500M sapıyor.
function aggregateTracksByTitle(tracks) {
    const agg = new Map();
    (tracks || []).forEach(t => {
        const key = normalizeKworbTitle(t.title);
        const cur = agg.get(key);
        if (cur) {
            cur.total += Number(t.total) || 0;
            cur.daily += Number(t.daily) || 0;
        } else {
            agg.set(key, { title: t.title, total: Number(t.total) || 0, daily: Number(t.daily) || 0 });
        }
    });
    return Array.from(agg.values());
}

function getCleanSnapshotDelta(liveStats, snapshot, days) {
    if (!snapshot) return null;
    let cleanDelta = 0;

    if (snapshot.tracks && Object.keys(snapshot.tracks).length > 0) {
        aggregateTracksByTitle(liveStats.tracks).forEach(track => {
            const trackTitleNorm = normalizeKworbTitle(track.title);
            let snapTrack = snapshot.tracks[track.title];
            if (!snapTrack) {
                // "* " prefix'li ve prefix'siz varyantlar aynı şarkı — normalize ederek eşle.
                const foundKey = Object.keys(snapshot.tracks).find(k => normalizeKworbTitle(k) === trackTitleNorm);
                if (foundKey) {
                    snapTrack = snapshot.tracks[foundKey];
                }
            }
            
            if (snapTrack && typeof snapTrack.total === 'number') {
                let trackDelta = track.total - snapTrack.total;
                if (trackDelta < 0) trackDelta = 0;

                const dailyEst = getTrueDailyAverage(track.daily || 0);
                const expectedGrowth = dailyEst * days;
                const maxReasonable = Math.max(2_000_000 * (days / 7), expectedGrowth * 3);

                if (trackDelta > maxReasonable) {
                    console.warn(`[Snapshot Anomaly] Track: "${track.title}", Delta: ${trackDelta}, Max Reasonable: ${maxReasonable}. Estimating growth: ${expectedGrowth}`);
                    trackDelta = expectedGrowth;
                }
                cleanDelta += Math.round(trackDelta);
            } else {
                // If it is NOT in the snapshot, estimate its growth to avoid 118M jumps
                const dailyEst = Math.min(getTrueDailyAverage(track.daily || 0), MAX_TRACK_DAILY_EST);
                cleanDelta += Math.max(0, Math.round(dailyEst * days));
            }
        });
        return cleanDelta;
    }
    
    // Fallback: If snapshot has no track data, use career total delta, but cap it to something reasonable
    const rawDelta = liveStats.TotalSpotify - getSnapshotCareerTotal(snapshot);
    const maxReasonable = (liveStats.TotalDaily || 3000000) * days * 2;
    if (rawDelta > 0 && rawDelta <= maxReasonable) {
        return rawDelta;
    }
    return Math.round((liveStats.TotalDaily || 3000000) * days);
}

function getCleanYTDDelta(liveStats) {
    return liveStats.tracks.reduce((sum, track) => {
        const start = getTrackYTDBaseline(track.title, track.spotifyId);
        return start === null ? sum : sum + Math.max(0, track.total - start);
    }, 0);
}

function getUTCDateString(daysAgo = 0) {
    const d = new Date();
    d.setUTCDate(d.getUTCDate() - daysAgo);
    return d.toISOString().split('T')[0];
}

function waitForFirestore(timeoutMs = 3000) {
    return new Promise(resolve => {
        if (typeof window.getHistoricalSnapshot === 'function') { resolve(true); return; }
        const timer = setTimeout(() => resolve(false), timeoutMs);
        window.addEventListener('firestore-ready', () => {
            clearTimeout(timer);
            resolve(true);
        }, { once: true });
    });
}

function getTrackFromSnapshot(trackTitle, snapshot) {
    if (!snapshot || !snapshot.tracks) return null;
    return snapshot.tracks[trackTitle] || null;
}

function getAlbumFromSnapshot(albumName, snapshot) {
    if (!snapshot || !snapshot.albums) return null;
    return snapshot.albums[albumName] || null;
}

// ── Milestone Hesaplayıcı ──────────────────────────────────────
function calculateImprovedMilestone(track, snap7, snap30) {
    const hist7       = getTrackFromSnapshot(track.title, snap7);
    const hist30      = getTrackFromSnapshot(track.title, snap30);
    const ytdBaseline = getTrackYTDBaseline(track.title);
    const ytdDays     = getYTDDaysElapsed();

    let projectedDaily, confidence;
    const dailyEst = getTrueDailyAverage(track.daily || 0);

    let realWeeklyAvg = null;
    if (hist7 && track.total > hist7.total) {
        let delta = track.total - hist7.total;
        const expected = dailyEst * 7;
        const cap = Math.max(2_000_000, expected * 3);
        if (delta > cap) {
            delta = expected;
        }
        realWeeklyAvg = delta / 7;
    }

    let realMonthlyAvg = null;
    if (hist30 && track.total > hist30.total) {
        let delta = track.total - hist30.total;
        const expected = dailyEst * 30;
        const cap = Math.max(5_000_000, expected * 3);
        if (delta > cap) {
            delta = expected;
        }
        realMonthlyAvg = delta / 30;
    }

    let ytdAvg = null;
    if (ytdBaseline && track.total > ytdBaseline) {
        let delta = track.total - ytdBaseline;
        const expected = dailyEst * ytdDays;
        const cap = Math.max(10_000_000, expected * 3);
        if (delta > cap) {
            delta = expected;
        }
        ytdAvg = delta / ytdDays;
    }

    if (realWeeklyAvg !== null && realMonthlyAvg !== null) {
        if (ytdAvg !== null && ytdDays > 30) {
            projectedDaily = realWeeklyAvg * 0.5 + realMonthlyAvg * 0.3 + ytdAvg * 0.2;
        } else {
            projectedDaily = realWeeklyAvg * 0.6 + realMonthlyAvg * 0.4;
        }
        confidence = "high";
    } else if (realWeeklyAvg !== null) {
        projectedDaily = realWeeklyAvg;
        confidence = "medium";
    } else if (ytdAvg !== null) {
        projectedDaily = ytdAvg;
        confidence = "medium";
    } else {
        projectedDaily = dailyEst;
        confidence = "low";
    }

    if (projectedDaily <= 0 && track.daily > 0) {
        projectedDaily = dailyEst;
    }

    let nextMilestone;
    if (track.total >= 1000000000) {
        nextMilestone = Math.ceil(track.total / 100000000) * 100000000;
        if (nextMilestone === track.total) nextMilestone += 100000000;
    } else if (track.total >= 100000000) {
        nextMilestone = Math.ceil(track.total / 100000000) * 100000000;
        if (nextMilestone === track.total) nextMilestone += 100000000;
    } else if (track.total >= 10000000) {
        nextMilestone = Math.ceil(track.total / 10000000) * 10000000;
        if (nextMilestone === track.total) nextMilestone += 10000000;
    } else {
        nextMilestone = Math.ceil(track.total / 1000000) * 1000000;
        if (nextMilestone === track.total) nextMilestone += 1000000;
    }

    const remaining = nextMilestone - track.total;
    const daysLeft  = projectedDaily > 0 ? Math.ceil(remaining / projectedDaily) : null;

    return { target: nextMilestone, remaining, daysLeft, confidence, projectedDaily };
}

// ── Year-End 2026 Projection ───────────────────────────────────
function renderEOYProjection(liveStats, snap7, snap30) {
    const totalEl   = document.getElementById('eoy-total');
    if (!totalEl) return;

    const addNoteEl   = document.getElementById('eoy-add-note');
    const ytdEl       = document.getElementById('eoy-ytd');
    const ytdSubEl    = document.getElementById('eoy-ytd-sub');
    const dailyEl     = document.getElementById('eoy-daily-rate');
    const confEl      = document.getElementById('eoy-confidence');
    const confNoteEl  = document.getElementById('eoy-conf-note');
    const pctLabel    = document.getElementById('eoy-pct-label');
    const daysLeftEl  = document.getElementById('eoy-days-left');
    const progressBar = document.getElementById('eoy-progress-bar');

    const careerTotal = liveStats.TotalSpotify;
    const ytdDays     = getYTDDaysElapsed();
    const ytdDelta    = getCleanYTDDelta(liveStats);

    // Year progress
    const now      = new Date();
    const yearEnd  = new Date(CURRENT_YEAR, 11, 31, 23, 59, 59);
    const yearStart= new Date(CURRENT_YEAR, 0, 1);
    const totalYearDays = Math.ceil((yearEnd - yearStart) / 86400000);
    const daysLeft = Math.max(0, Math.ceil((yearEnd - now) / 86400000));
    const yearPct  = ((totalYearDays - daysLeft) / totalYearDays * 100);

    // Compute weighted projected daily rate
    const ytdAvg    = ytdDays > 0 ? ytdDelta / ytdDays : 0;
    const cleanWeeklyDelta = getCleanSnapshotDelta(liveStats, snap7, 7);
    const cleanMonthlyDelta = getCleanSnapshotDelta(liveStats, snap30, 30);
    const weeklyAvg  = cleanWeeklyDelta !== null ? cleanWeeklyDelta / 7 : null;
    const monthlyAvg = cleanMonthlyDelta !== null ? cleanMonthlyDelta / 30 : null;

    let projectedDaily, confidence, confNote;
    if (ytdAvg > 0 && monthlyAvg !== null && weeklyAvg !== null) {
        projectedDaily = weeklyAvg * 0.35 + monthlyAvg * 0.45 + ytdAvg * 0.20;
        confidence = "high";
        confNote = "YTD + 30d + 7d";
    } else if (ytdAvg > 0 && monthlyAvg !== null) {
        projectedDaily = monthlyAvg * 0.65 + ytdAvg * 0.35;
        confidence = "medium";
        confNote = "YTD + 30d";
    } else if (ytdAvg > 0) {
        projectedDaily = ytdAvg;
        confidence = "low";
        confNote = "YTD only";
    } else {
        projectedDaily = liveStats.TotalDaily || 0;
        confidence = "low";
        confNote = "Live daily fallback";
    }

    // Project EOY total
    const projectedAdd = projectedDaily * daysLeft;
    const projectedEOY = careerTotal + projectedAdd;
    const projectedYearTotal = ytdDelta + projectedAdd;

    // Format helpers
    const fmtB = n => (n / 1e9).toFixed(2) + 'B';
    const fmtM = n => (n / 1e6).toFixed(1) + 'M';
    const fmtBig = n => n >= 1e9 ? fmtB(n) : fmtM(n);

    // Render
    totalEl.textContent = fmtB(projectedEOY);
    if (addNoteEl) addNoteEl.innerHTML =
        `+${fmtBig(projectedAdd)} expected in next ${daysLeft.toLocaleString()} days · ` +
        `<span style="color:rgba(255,255,255,0.4);">${fmtBig(projectedYearTotal)} total in 2026</span>`;
    if (ytdEl) ytdEl.textContent = fmtBig(projectedYearTotal);
    if (ytdSubEl) ytdSubEl.textContent =
        `${fmtBig(ytdDelta)} earned · +${fmtBig(projectedAdd)} projected`;
    if (dailyEl) dailyEl.textContent = '+' + Math.round(projectedDaily).toLocaleString();

    if (confEl) {
        confEl.textContent = confidence;
        confEl.style.color = confidence === 'high'   ? '#4ade80'
                            : confidence === 'medium' ? '#d4a853'
                            : '#888';
    }
    if (confNoteEl) confNoteEl.textContent = confNote;

    if (pctLabel) pctLabel.textContent = `${yearPct.toFixed(1)}% of ${CURRENT_YEAR} elapsed`;
    if (daysLeftEl) daysLeftEl.textContent = `${daysLeft.toLocaleString()} days remaining`;
    if (progressBar) {
        // Trigger animation
        setTimeout(() => { progressBar.style.width = yearPct + '%'; }, 100);
    }
}

// --- 3. AKILLI PARSER ---
function analyzeKworbData(htmlInput) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlInput, 'text/html');
    const rows = doc.querySelectorAll('table.addpos tbody tr');

    let stats = {
        TotalSpotify: 0,
        TotalDaily: 0,
        "Justified": { total: 0, daily: 0 },
        "FutureSex/LoveSounds": { total: 0, daily: 0 },
        "The 20/20 Experience": { total: 0, daily: 0 },
        "The 20/20 Experience \u2013 2 of 2": { total: 0, daily: 0 },
        "Man of the Woods": { total: 0, daily: 0 },
        "Everything I Thought It Was": { total: 0, daily: 0 },
        "Orphan": { total: 0, daily: 0 },
        tracks: []
    };

    const tables = doc.querySelectorAll('table');
    if (tables.length > 0) {
        const tds = tables[0].querySelectorAll('td');
        if (tds[1]) stats.TotalSpotify = parseInt(tds[1].textContent.replace(/,/g, ''), 10) || 0;
        if (tds[6]) stats.TotalDaily   = parseInt(tds[6].textContent.replace(/,/g, ''), 10) || 0;
    }

    rows.forEach(row => {
        const cols = row.querySelectorAll('td');
        if (cols.length >= 3) {
            let title = cols[0].textContent.trim();
            let lowerTitle = title.toLowerCase();
            let valTotal = parseInt(cols[1].textContent.replace(/,/g, ''), 10) || 0;
            let valDaily = parseInt(cols[2].textContent.replace(/,/g, ''), 10) || 0;

            const spotifyId = cols[0].querySelector('a')?.href.match(/track\/([a-zA-Z0-9]+)/)?.[1];
            stats.tracks.push({ title, spotifyId, total: valTotal, daily: valDaily });

            let matched = false;
            for (let key in songToAlbumMap) {
                if (lowerTitle.includes(key.toLowerCase())) {
                    let albName = songToAlbumMap[key];
                    if (stats[albName]) {
                        stats[albName].total += valTotal;
                        stats[albName].daily += valDaily;
                    }
                    matched = true;
                    break;
                }
            }
            if (!matched) {
                stats["Orphan"].total += valTotal;
                stats["Orphan"].daily += valDaily;
            }
        }
    });

    return stats;
}

// --- 4. TABLE RENDERERS ---

function renderTracksTable() {
    const tbody = document.getElementById('streams-table-body');
    if (!tbody) return;

    const sorted = [..._tracksData].sort((a, b) => {
        const dir = trackSort.asc ? 1 : -1;
        switch (trackSort.col) {
            case 'title':  return dir * a.title.localeCompare(b.title);
            case 'total':  return dir * (a.total - b.total);
            case 'daily':  return dir * (a.daily - b.daily);
            case 'real7d': return dir * ((a.real7d  ?? -Infinity) - (b.real7d  ?? -Infinity));
            case 'real30d':return dir * ((a.real30d ?? -Infinity) - (b.real30d ?? -Infinity));
            case 'ytd':    return dir * ((a.ytd     ?? -Infinity) - (b.ytd     ?? -Infinity));
            case 'eoy':    return dir * (a.eoyProjected - b.eoyProjected);
            case 'milestone': {
                const da = a.milestone.daysLeft === null ? Infinity : a.milestone.daysLeft;
                const db = b.milestone.daysLeft === null ? Infinity : b.milestone.daysLeft;
                return dir * (da - db);
            }
            default: return 0;
        }
    });

    const filtered = _trackSearchQuery
        ? sorted.filter(t => t.title.toLowerCase().includes(_trackSearchQuery))
        : sorted.slice(0, 15);

    const countEl = document.getElementById('track-count');
    if (countEl) {
        if (_trackSearchQuery) {
            countEl.textContent = `${filtered.length} of ${_tracksData.length} tracks`;
        } else {
            countEl.textContent = `Top 15 of ${_tracksData.length} tracks — search to explore all`;
        }
    }

    tbody.innerHTML = '';
    filtered.forEach(track => {
        let real7Cell, real30Cell, ytdCell;

        if (track.real7d !== null && !track.real7dEst) {
            real7Cell = `<td class="positive-trend">${fmtDelta(track.real7d)}</td>`;
        } else if (track.real7d !== null && track.real7dEst) {
            real7Cell = `<td style="color:#d4a853;font-style:italic;" title="Estimated">~${fmtNum(track.real7d)}</td>`;
        } else {
            real7Cell = `<td style="color:#555;">—</td>`;
        }

        if (track.real30d !== null && !track.real30dEst) {
            real30Cell = `<td class="positive-trend">${fmtDelta(track.real30d)}</td>`;
        } else if (track.real30d !== null && track.real30dEst) {
            real30Cell = `<td style="color:#d4a853;font-style:italic;" title="Estimated">~${fmtNum(track.real30d)}</td>`;
        } else {
            real30Cell = `<td style="color:#555;">—</td>`;
        }

        if (track.ytd !== null) {
            ytdCell = `<td style="color:#a78bfa;font-weight:600;">${fmtDelta(track.ytd)}</td>`;
        } else {
            ytdCell = `<td style="color:#555;">—</td>`;
        }

        const eoyCell = `<td style="color:#d4a853;font-weight:600;">~${formatCompact(track.eoyProjected)}</td>`;
        const milestoneCell = `<td>${formatMilestone(track.milestone.target, track.milestone.daysLeft)}</td>`;

        const tr = document.createElement('tr');
        
        let displayTitle = track.title;
        if (displayTitle.toUpperCase().includes("CAN'T STOP THE FEELING!") && !displayTitle.toUpperCase().includes("FILM VERSION")) {
            displayTitle = "CAN'T STOP THE FEELING!";
        }

        tr.innerHTML = `
            <td>${displayTitle}</td>
            <td>${fmtNum(track.total)}</td>
            <td class="positive-trend">${fmtDelta(track.daily)}</td>
            ${real7Cell}${real30Cell}${ytdCell}${eoyCell}${milestoneCell}
        `;
        tbody.appendChild(tr);
    });

    // Sort indicator güncelle
    const table = document.getElementById('tracks-table');
    if (table) {
        table.querySelectorAll('thead th[data-sort-col]').forEach(th => {
            const col = th.dataset.sortCol;
            const label = th.dataset.label;
            if (col === trackSort.col) {
                th.textContent = label + (trackSort.asc ? ' ▲' : ' ▼');
                th.style.color = '#fff';
            } else {
                th.textContent = label;
                th.style.color = '';
            }
        });
    }
}

function renderAlbumsTable() {
    const tbody = document.getElementById('album-table-body');
    if (!tbody) return;

    const sorted = [..._albumsData].sort((a, b) => {
        const dir = albumSort.asc ? 1 : -1;
        switch (albumSort.col) {
            case 'name': return dir * a.id.localeCompare(b.id);
            case 'year': {
                const ya = isNaN(Number(a.year)) ? 9999 : Number(a.year);
                const yb = isNaN(Number(b.year)) ? 9999 : Number(b.year);
                return dir * (ya - yb);
            }
            case 'total':  return dir * (a.total - b.total);
            case 'daily':  return dir * (a.daily - b.daily);
            case 'real7d': return dir * ((a.real7d ?? -Infinity) - (b.real7d ?? -Infinity));
            case 'ytd':
                if (a.ytd === null || b.ytd === null) return Number(a.ytd === null) - Number(b.ytd === null);
                return dir * (a.ytd - b.ytd);
            case 'pct':    return dir * (a.pctDaily - b.pctDaily);
            case 'eoy':    return dir * (a.eoyProjected - b.eoyProjected);
            case 'milestone': {
                const da = a.daysToMilestone === null ? Infinity : a.daysToMilestone;
                const db = b.daysToMilestone === null ? Infinity : b.daysToMilestone;
                return dir * (da - db);
            }
            default: return 0;
        }
    });

    tbody.innerHTML = '';
    sorted.forEach(album => {
        if (album.id === 'Orphan') return; // Leaderboard'da gösterme, pie chart'ta kalır

        const barColor  = eraColors[album.id] || "#d4a853";
        const imgSrc    = albumCovers[album.id];
        const thumbHTML = imgSrc
            ? `<img src="${imgSrc}" style="width:40px;height:40px;border-radius:4px;object-fit:cover;flex-shrink:0;">`
            : `<div style="width:40px;height:40px;border-radius:4px;background:repeating-radial-gradient(#050505 0,#050505 2px,#111 3px,#111 4px);flex-shrink:0;"></div>`;

        let weekly7Cell;
        if (album.real7d !== null) {
            weekly7Cell = `<td class="positive-trend" style="vertical-align:middle;">${fmtDelta(album.real7d)}</td>`;
        } else {
            weekly7Cell = `<td style="vertical-align:middle;color:#555;">—</td>
            `;
        }

        const eoyCell = `<td style="color:#d4a853;font-weight:600;vertical-align:middle;">~${formatCompact(album.eoyProjected)}</td>`;
        const milestoneCell = `<td style="vertical-align:middle;">${formatMilestone(album.nextMilestone, album.daysToMilestone)}</td>`;

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div style="display:flex;align-items:center;gap:12px;">
                    ${thumbHTML}
                    <div>
                        <div style="font-weight:700;color:#fff;">${album.id}</div>
                        <div style="width:100%;height:4px;background:rgba(255,255,255,0.05);margin-top:8px;border-radius:2px;overflow:hidden;">
                            <div style="width:${album.pctDaily}%;height:100%;background:${barColor};box-shadow:0 0 10px ${barColor};border-radius:2px;transition:width 1.5s ease-out;"></div>
                        </div>
                    </div>
                </div>
            </td>
            <td style="vertical-align:middle;text-align:center;">${album.year}</td>
            <td style="vertical-align:middle;">${fmtNum(album.total)}</td>
            <td class="positive-trend" style="vertical-align:middle;">${fmtDelta(album.daily)}</td>
            ${weekly7Cell}
            <td style="color:#a78bfa;font-weight:600;vertical-align:middle;">
                ${album.ytd === null ? '—' : fmtDelta(album.ytd)}
            </td>
            <td style="vertical-align:middle;color:${barColor};font-weight:700;">${album.pctDaily.toFixed(1)}%</td>
            ${eoyCell}
            ${milestoneCell}
        `;
        tbody.appendChild(tr);
    });

    // Sort indicator güncelle
    const table = document.getElementById('album-leaderboard-table');
    if (table) {
        table.querySelectorAll('thead th[data-sort-col]').forEach(th => {
            const col = th.dataset.sortCol;
            const label = th.dataset.label;
            if (col === albumSort.col) {
                th.textContent = label + (albumSort.asc ? ' ▲' : ' ▼');
                th.style.color = '#fff';
            } else {
                th.textContent = label;
                th.style.color = '';
            }
        });
    }
}

// ── Sort Click Handler Bağlayıcı ──────────────────────────────
function attachSortHandlers() {
    // Tracks tablosu
    const tracksTable = document.getElementById('tracks-table');
    if (tracksTable) {
        tracksTable.querySelectorAll('thead th[data-sort-col]').forEach(th => {
            th.style.cursor = 'pointer';
            th.title = 'Sıralamak için tıkla';
            th.addEventListener('click', () => {
                const col = th.dataset.sortCol;
                if (trackSort.col === col) {
                    trackSort.asc = !trackSort.asc;
                } else {
                    trackSort.col = col;
                    trackSort.asc = false;
                }
                renderTracksTable();
            });
        });
    }

    // Albums tablosu
    const albumsTable = document.getElementById('album-leaderboard-table');
    if (albumsTable) {
        albumsTable.querySelectorAll('thead th[data-sort-col]').forEach(th => {
            th.style.cursor = 'pointer';
            th.title = 'Sıralamak için tıkla';
            th.addEventListener('click', () => {
                const col = th.dataset.sortCol;
                if (albumSort.col === col) {
                    albumSort.asc = !albumSort.asc;
                } else {
                    albumSort.col = col;
                    albumSort.asc = false;
                }
                renderAlbumsTable();
            });
        });
    }
}

// --- 5. TREND CHART ---

let trendChartInst = null;

// Snapshot'ın career_total'i, "* " prefix'i yüzünden mükerrer yazılan track'leri
// içerebiliyor (2026-07-11 → 2026-07-25 arası snapshot'lar ~98.9M şişik).
// Firestore'daki geçmişi geriye dönük düzeltemediğimiz için toplamı track
// listesinden normalize ederek yeniden hesaplıyoruz; track yoksa ham değere düşüyoruz.
// NOT: Toplamı track listesinden yeniden hesaplayamayız — snapshot'ta tracks bir MAP
// ve Kworb'da aynı başlığa sahip birden fazla satır var (~548M bu şekilde eziliyor).
// Bu yüzden ham career_total'dan SADECE mükerrer başlıkların katkısını düşüyoruz.
function getSnapshotCareerTotal(snap) {
    if (!snap) return 0;
    const raw = Number(snap.career_total) || 0;
    if (!snap.tracks || typeof snap.tracks !== 'object') return raw;
    const seen = new Set();
    let dupSum = 0;
    for (const [title, vals] of Object.entries(snap.tracks)) {
        const norm = normalizeKworbTitle(title);
        if (seen.has(norm)) {
            dupSum += Number(vals && vals.total) || 0;
            continue;
        }
        seen.add(norm);
    }
    return dupSum > 0 && raw > dupSum ? raw - dupSum : raw;
}

function buildTrendChart(snapshots, liveTotal) {
    const canvas = document.getElementById('trendChart');
    if (!canvas) return;

    // Veri noktaları: YTD baseline + Firestore snapshots + bugün (canlı)
    const points = [];

    // Firestore snapshot'ları filtrele ve sırala
    snapshots.forEach(s => {
        if (s && s.date) {
            const value = getSnapshotCareerTotal(s);
            if (value > 0) points.push({ date: s.date, value });
        }
    });

    // Kronolojik sırala, bugünü sona ekle
    points.sort((a, b) => a.date.localeCompare(b.date));
    points.push({ date: getUTCDateString(0) + ' (live)', value: liveTotal });

    // Eğer Firestore'da hiç veri yoksa sadece YTD baseline + bugünü göster
    if (points.length < 2) {
        points.unshift({ date: YTD_2026_BASELINE.date, value: YTD_2026_BASELINE.career_total });
    }

    const noDataMsg = document.getElementById('trend-no-data');

    if (points.length < 2) {
        if (noDataMsg) noDataMsg.style.display = 'block';
        canvas.style.display = 'none';
        return;
    }
    if (noDataMsg) noDataMsg.style.display = 'none';
    canvas.style.display = 'block';

    const labels = points.map(p => p.date);
    const values = points.map(p => p.value);

    // Renk gradyanı
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createLinearGradient(0, 0, 0, 280);
    gradient.addColorStop(0,   'rgba(212,168,83,0.35)');
    gradient.addColorStop(1,   'rgba(212,168,83,0.00)');

    const accentColor = getComputedStyle(document.documentElement)
        .getPropertyValue('--accent-bronze').trim() || '#d4a853';

    if (trendChartInst) trendChartInst.destroy();
    trendChartInst = new Chart(ctx, {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label: 'Career Total Streams',
                data: values,
                borderColor: accentColor,
                backgroundColor: gradient,
                borderWidth: 2,
                pointRadius: points.length <= 5 ? 5 : 3,
                pointBackgroundColor: accentColor,
                pointBorderColor: '#050505',
                pointBorderWidth: 2,
                tension: 0.35,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(5,5,5,0.9)',
                    borderColor: accentColor + '66',
                    borderWidth: 1,
                    titleColor: accentColor,
                    bodyColor: '#fff',
                    callbacks: {
                        label: ctx => ' ' + ctx.parsed.y.toLocaleString('en-US') + ' streams'
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: '#666',
                        font: { family: "'Space Grotesk', sans-serif", size: 10 },
                        maxRotation: 45,
                        autoSkip: true,
                        maxTicksLimit: 10
                    },
                    grid: { color: 'rgba(255,255,255,0.04)' }
                },
                y: {
                    ticks: {
                        color: '#666',
                        font: { family: "'Space Grotesk', sans-serif", size: 10 },
                        callback: v => (v / 1_000_000_000).toFixed(2) + 'B'
                    },
                    grid: { color: 'rgba(255,255,255,0.04)' }
                }
            }
        }
    });
}

// Era değişince chart renklerini güncelle
document.addEventListener('eraChanged', () => {
    if (!trendChartInst) return;
    const c = getComputedStyle(document.documentElement)
        .getPropertyValue('--accent-bronze').trim() || '#d4a853';
    const ds = trendChartInst.data.datasets[0];
    ds.borderColor = c;
    ds.pointBackgroundColor = c;
    // Gradient yerine solid fill (gradient canvas'a bağlı, renk değişince yeniden oluşturmak gerekir)
    ds.backgroundColor = c + '33';
    trendChartInst.options.plugins.tooltip.borderColor = c + '66';
    trendChartInst.options.plugins.tooltip.titleColor  = c;
    trendChartInst.update('none');
});

// --- 6. ANA YÜKLEYİCİ ---

async function initStreamsDashboard() {
    try {
        // ── ADIM A+B: Kworb fetch ve Firestore init paralel başlat ───
        const [res, firestoreOk] = await Promise.all([
            fetch(MY_DYNAMIC_API),
            waitForFirestore()
        ]);
        const html = await res.text();
        const liveStats = analyzeKworbData(html);

        const jtTotalCareer  = document.getElementById('jt-total-career');
        const jtDailyCareer  = document.getElementById('jt-daily-career');
        const radarGrid      = document.getElementById('milestone-radar');

        const allAlbums = ["Justified", "FutureSex/LoveSounds", "The 20/20 Experience", "The 20/20 Experience \u2013 2 of 2", "Man of the Woods", "Everything I Thought It Was", "Orphan"];

        // ── ADIM B: Firestore — snap7, snap30 ve trend verileri ──────
        let snap7  = null;
        let snap30 = null;
        let snapToday = null;
        let trendSnapshots = [];

        if (firestoreOk) {
            // Trend chart için sparse key points (33→13 okuma)
            const trendDays = [2, 3, 5, 7, 10, 14, 18, 21, 25, 30];
            const [s7, s30, sToday, ...trendResults] = await Promise.all([
                window.getHistoricalSnapshot(getUTCDateString(7)),
                window.getHistoricalSnapshot(getUTCDateString(30)),
                window.getHistoricalSnapshot(getUTCDateString(0)),
                ...trendDays.map(d => window.getHistoricalSnapshot(getUTCDateString(d)))
            ]);
            snap7  = s7;
            snap30 = s30;
            snapToday = sToday;
            trendSnapshots = trendResults.filter(Boolean);
        }

        // Kworb'da JT credit'i kalkan track'leri Firestore'dan merge et.
        // daily-snapshot.js Madonna gibi diger artist sayfalarindan cekip yaziyor;
        // canli parser (analyzeKworbData) JT'nin sayfasina bakiyor, onlari goremez.
        // NOT: Kworb feature track'lerini "* " ile prefixliyor. Snapshot'ta aynı şarkı
        // hem JT sayfasından ("* Love Sex Magic…") hem de asıl sanatçının sayfasından
        // ("Love Sex Magic…") gelebiliyor. Ham string karşılaştırması bunları iki ayrı
        // şarkı sanıp career total'i ~98.9M şişiriyordu → normalizeKworbTitle şart.
        const seenTitles = new Set(liveStats.tracks.map(t => normalizeKworbTitle(t.title)));
        let hasRadioEdit = false;
        let hasLSM = false;
        // Bayraklar CANLI listeden de doldurulmalı. Aksi halde Kworb şarkıyı geri
        // getirdiğinde (2026-08: "4 Minutes" JT sayfasına 538M olarak döndü) merge
        // döngüsü mükerrer diye atlıyor, bayrak false kalıyor ve aşağıdaki fallback
        // gerçek sayının ÜZERİNE sentetik baseline ekliyordu.
        const markKnownExtras = (normTitle) => {
            if (normTitle.includes('not a bad thing') && normTitle.includes('radio edit')) hasRadioEdit = true;
            if (normTitle.includes('love sex magic')) hasLSM = true;
        };
        seenTitles.forEach(markKnownExtras);
        if (snapToday && snapToday.tracks) {
            for (const [title, vals] of Object.entries(snapToday.tracks)) {
                const normTitle = normalizeKworbTitle(title);
                if (seenTitles.has(normTitle)) continue;
                seenTitles.add(normTitle);
                const total = Number(vals.total) || 0;
                const daily = Number(vals.daily) || 0;
                liveStats.tracks.push({ title, total, daily });
                liveStats.TotalSpotify += total;
                liveStats.TotalDaily   += daily;
                markKnownExtras(normTitle);
                let matched = false;
                for (const key in songToAlbumMap) {
                    if (title.toLowerCase().includes(key.toLowerCase())) {
                        const albName = songToAlbumMap[key];
                        if (liveStats[albName]) {
                            liveStats[albName].total += total;
                            liveStats[albName].daily += daily;
                        }
                        matched = true;
                        break;
                    }
                }
                if (!matched) {
                    liveStats['Orphan'].total += total;
                    liveStats['Orphan'].daily += daily;
                }
            }
        }
        // Canlı + snapshot birleştikten sonra KESİN kontrol: track herhangi bir kaynaktan
        // (canlı Kworb ya da Firestore snapshot) geldiyse fallback enjeksiyonuna gerek yok.
        // Yukarıdaki döngü liveTitles'taki track'lerde `continue` ettiği için bu bayrakları
        // kaçırıyordu → track canlı/snapshot'ta varken fallback ikinci kez ~118M enjekte
        // edip career total'i ve projeksiyonu bozuyordu. Tüm merge edilmiş listeyi tarıyoruz.
        hasRadioEdit = liveStats.tracks.some(t => { const lc = t.title.toLowerCase(); return lc.includes('not a bad thing') && lc.includes('radio edit'); });
        hasLSM       = liveStats.tracks.some(t => { const lc = t.title.toLowerCase(); return lc.includes('love sex magic'); });

        // Fallback: Firestore'da "Love Sex Magic" varyantlari yoksa
        if (!hasLSM) {
            const baselineDate = '2026-06-30';
            const baselineTotal = 96_685_624;
            const dailyGrowth = 17_965;
            const days = Math.max(0, Math.round(
                (Date.now() - new Date(baselineDate + 'T00:00:00Z').getTime()) / 86400000
            ));
            const fbTotal = baselineTotal + days * dailyGrowth;
            liveStats.tracks.push({
                title: 'Love Sex Magic (feat. Justin Timberlake)',
                total: fbTotal,
                daily: dailyGrowth
            });
            liveStats.TotalSpotify += fbTotal;
            liveStats.TotalDaily   += dailyGrowth;
            liveStats['Orphan'].total += fbTotal;
            liveStats['Orphan'].daily += dailyGrowth;
            console.log(`[streams.js fallback] +${fbTotal.toLocaleString('en-US')} for Love Sex Magic (no Firestore data)`);
        }

        // 4 Minutes: JT'nin Kworb sayfasında olmayan sürümler. Eskiden burada
        // sentetik bir baseline vardı (102.4M @ 2026-04-23, +120K/gün); artık
        // Madonna'nın sayfasından gerçek rakam okunuyor ve hangi satırın eksik
        // olduğu başlık yazımından değil, canlı listeyle farktan belirleniyor.
        if (typeof fetchFourMinutesExtras === 'function') {
            const fourMin = await fetchFourMinutesExtras(liveStats.tracks.map(t => t.title));
            fourMin.tracks.forEach(t => {
                liveStats.tracks.push({ title: t.title, total: t.total, daily: t.daily });
                liveStats.TotalSpotify += t.total;
                liveStats.TotalDaily   += t.daily;
                liveStats['Orphan'].total += t.total;
                liveStats['Orphan'].daily += t.daily;
            });
            if (fourMin.total > 0) {
                console.log(`[streams.js] 4 Minutes: +${fourMin.total.toLocaleString('en-US')} ` +
                            `across ${fourMin.tracks.length} versions (${fourMin.live ? 'live Kworb' : 'fallback'})`);
            }
        }

        // Kworb'un JT sayfasında olmayan kredili parçalar (Lonely Island, TROLLS
        // Holiday, …) — bkz. missing-tracks.js. Snapshot merge'ünden SONRA çağrılıyor:
        // daily-snapshot.js bunları da yazıyor, snapshot'tan gelen satır zaten
        // listedeyse modül onu atlıyor.
        if (typeof fetchMissingTracks === 'function') {
            const missing = await fetchMissingTracks(liveStats.tracks.map(t => t.title));
            missing.tracks.forEach(t => {
                liveStats.tracks.push({ title: t.title, total: t.total, daily: t.daily });
                liveStats.TotalSpotify += t.total;
                liveStats.TotalDaily   += t.daily;
                let albName = 'Orphan';
                for (const key in songToAlbumMap) {
                    if (t.title.toLowerCase().includes(key.toLowerCase())) { albName = songToAlbumMap[key]; break; }
                }
                const bucket = liveStats[albName] || liveStats['Orphan'];
                bucket.total += t.total;
                bucket.daily += t.daily;
            });
            if (missing.total > 0) {
                console.log(`[streams.js] Kworb-dışı parçalar: +${missing.total.toLocaleString('en-US')} ` +
                            `across ${missing.tracks.length} tracks (${missing.live ? 'live dashboard' : 'fallback'})`);
            }
        }

        // Fallback: Firestore'da "Not A Bad Thing - Radio Edit" varyantlari yoksa
        if (!hasRadioEdit) {
            const baselineDate = '2026-05-24';
            const baselineTotal = 118_417_347;
            const dailyGrowth = 1_500;
            const days = Math.max(0, Math.round(
                (Date.now() - new Date(baselineDate + 'T00:00:00Z').getTime()) / 86400000
            ));
            const fbTotal = baselineTotal + days * dailyGrowth;
            liveStats.tracks.push({
                title: 'Not A Bad Thing - Radio Edit',
                total: fbTotal,
                daily: dailyGrowth
            });
            liveStats.TotalSpotify += fbTotal;
            liveStats.TotalDaily   += dailyGrowth;
            
            const albName = "The 20/20 Experience \u2013 2 of 2";
            if (liveStats[albName]) {
                liveStats[albName].total += fbTotal;
                liveStats[albName].daily += dailyGrowth;
            } else {
                liveStats['Orphan'].total += fbTotal;
                liveStats['Orphan'].daily += dailyGrowth;
            }
            console.log(`[streams.js fallback] +${fbTotal.toLocaleString('en-US')} for Not A Bad Thing - Radio Edit (no Firestore data)`);
        }

        // TOP SECTION — animasyonu artik dogru deger ile baslat (extra track'ler merge edildi)
        _jtTotalDaily = liveStats.TotalDaily || 0;
        animateValue(jtTotalCareer, 0, liveStats.TotalSpotify, 2000);
        animateValue(jtDailyCareer, 0, _jtTotalDaily, 2000, "+");

        // ── ADIM C: Büyüme kartları ───────────────────────────────────
        function setGrowthCard(valueId, statusId, snapshot, label, days) {
            const valueEl  = document.getElementById(valueId);
            const statusEl = document.getElementById(statusId);
            if (!valueEl) return;

            const dailyEst = Math.round(_jtTotalDaily * days);
            const cleanDelta = getCleanSnapshotDelta(liveStats, snapshot, days);

            if (cleanDelta !== null) {
                valueEl.textContent = '+' + cleanDelta.toLocaleString('en-US');
                valueEl.classList.remove('loading');
                if (statusEl) { statusEl.textContent = 'Snapshot: ' + snapshot.date; statusEl.classList.add('ok'); }
            } else {
                // Snapshot yok — daily rate'ten hesapla
                valueEl.textContent = '+' + dailyEst.toLocaleString('en-US');
                valueEl.classList.remove('loading');
                valueEl.style.color = '#d4a853';
                if (statusEl) { statusEl.textContent = `Based on ${_jtTotalDaily.toLocaleString('en-US')}/day avg`; statusEl.classList.add('ok'); }
            }
        }

        setGrowthCard('jt-weekly-growth',  'snap7-status',  snap7,  '7d',  7);
        setGrowthCard('jt-monthly-growth', 'snap30-status', snap30, '30d', 30);

        // YTD: statik baseline
        const ytdEl     = document.getElementById('jt-ytd-growth');
        const ytdStatus = document.getElementById('snapytd-status');
        const ytdDelta  = getCleanYTDDelta(liveStats);
        const ytdDays   = getYTDDaysElapsed();
        if (ytdEl) { ytdEl.textContent = '+' + ytdDelta.toLocaleString('en-US'); ytdEl.classList.remove('loading'); }
        if (ytdStatus) {
            const matched = liveStats.tracks.filter(t => {
                const start = getTrackYTDBaseline(t.title, t.spotifyId);
                return start !== null && t.total >= start;
            }).length;
            ytdStatus.textContent = `Since Jan 1 · ${matched} matched recordings · ~${Math.round(ytdDelta / ytdDays).toLocaleString()}/day avg`;
            ytdStatus.classList.add('ok');
        }

        // ── ADIM E: Track verisi oluştur ──────────────────────────────
        _tracksData = liveStats.tracks.map(track => {
            const hist7Track  = getTrackFromSnapshot(track.title, snap7);
            const hist30Track = getTrackFromSnapshot(track.title, snap30);
            const ytdBaseline = getTrackYTDBaseline(track.title, track.spotifyId);

            let real7d = null, real7dEst = false;
            if (hist7Track && track.total > hist7Track.total) {
                real7d = track.total - hist7Track.total;
            } else {
                real7d = Math.floor(getTrueDailyAverage(track.daily) * 7);
                real7dEst = true;
            }

            let real30d = null, real30dEst = false;
            if (hist30Track && track.total > hist30Track.total) {
                real30d = track.total - hist30Track.total;
            } else {
                real30d = Math.floor(getTrueDailyAverage(track.daily) * 30);
                real30dEst = true;
            }

            const ytd = (ytdBaseline !== null && track.total >= ytdBaseline)
                ? track.total - ytdBaseline
                : null;

            const milestone = calculateImprovedMilestone(track, snap7, snap30);
            const now = new Date();
            const yearEnd = new Date(CURRENT_YEAR, 11, 31, 23, 59, 59);
            const daysLeft = Math.max(0, Math.ceil((yearEnd - now) / 86400000));
            const eoyProjected = track.total + milestone.projectedDaily * daysLeft;

            return { 
                title: track.title, 
                total: track.total, 
                daily: track.daily, 
                real7d, 
                real7dEst, 
                real30d, 
                real30dEst, 
                ytd, 
                eoyProjected, 
                milestone 
            };
        });
        renderTracksTable();

        // ── ADIM D: Album verisi oluştur ──────────────────────────────
        _albumsData = allAlbums.map(id => {
            const album = liveStats[id];
            const pctDaily = _jtTotalDaily > 0 ? (album.daily / _jtTotalDaily) * 100 : 0;
            const hist7Album = getAlbumFromSnapshot(id, snap7);
            const real7d = (hist7Album && album.total > hist7Album.total)
                ? album.total - hist7Album.total
                : null;

            // Find all tracks belonging to this album
            const albumTracks = _tracksData.filter(t => {
                const lowerTitle = t.title.toLowerCase();
                for (const key in songToAlbumMap) {
                    if (lowerTitle.includes(key.toLowerCase())) {
                        return songToAlbumMap[key] === id;
                    }
                }
                return id === 'Orphan'; // fallback to orphan if no other album matched
            });

            const tracked = albumTracks.filter(t => Number.isFinite(t.ytd));
            const ytd = tracked.length ? tracked.reduce((sum, t) => sum + t.ytd, 0) : null;

            // Sum up track projections
            const eoyProjected = albumTracks.reduce((sum, t) => sum + t.eoyProjected, 0);
            const albumProjectedDaily = albumTracks.reduce((sum, t) => sum + t.milestone.projectedDaily, 0);

            // Calculate milestone target and days left
            let nextMilestone;
            if (album.total >= 1000000000) {
                nextMilestone = Math.ceil(album.total / 500000000) * 500000000;
                if (nextMilestone === album.total) nextMilestone += 500000000;
            } else {
                nextMilestone = Math.ceil(album.total / 100000000) * 100000000;
                if (nextMilestone === album.total) nextMilestone += 100000000;
            }
            const remaining = nextMilestone - album.total;
            const daysToMilestone = albumProjectedDaily > 0 ? Math.ceil(remaining / albumProjectedDaily) : null;

            return {
                id,
                year: albumMetData[id].year,
                total: album.total,
                daily: album.daily,
                ytd,
                real7d,
                pctDaily,
                eoyProjected,
                albumProjectedDaily,
                nextMilestone,
                daysToMilestone
            };
        });
        renderAlbumsTable();

        // ── ADIM F: Sort handler'larını bağla ─────────────────────────
        attachSortHandlers();

        // ── ADIM G: Milestone Radar ───────────────────────────────────
        if (radarGrid) {
            radarGrid.innerHTML = '';
            const confidenceNote = document.getElementById('milestone-confidence-note');
            let highCount = 0;

            liveStats.tracks.slice(0, 10).forEach(track => {
                if (track.daily <= 10000) return;
                const milestone = calculateImprovedMilestone(track, snap7, snap30);
                if (milestone.confidence === 'high') highCount++;

                const targetText = milestone.target >= 1000000000
                    ? (milestone.target / 1000000000) + "B"
                    : (milestone.target / 1000000) + "M";
                const daysDisplay = milestone.daysLeft !== null ? milestone.daysLeft.toLocaleString() + ' Days' : 'N/A';

                let etaText = '';
                if (milestone.daysLeft !== null) {
                    const etaDate = new Date();
                    etaDate.setDate(etaDate.getDate() + milestone.daysLeft);
                    etaText = etaDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                }

                const confidenceBadge = `<span class="confidence-badge confidence-${milestone.confidence}">${milestone.confidence}</span>`;
                const card = document.createElement('div');
                card.className = "milestone-card";
                
                let displayTitle = track.title;
                if (displayTitle.toUpperCase().includes("CAN'T STOP THE FEELING!") && !displayTitle.toUpperCase().includes("FILM VERSION")) {
                    displayTitle = "CAN'T STOP THE FEELING!";
                }

                card.innerHTML = `
                    <div style="font-size:0.8rem;color:#888;text-transform:uppercase;margin-bottom:6px;">Countdown to ${targetText} ${confidenceBadge}</div>
                    <div style="font-size:1.2rem;font-weight:700;margin:10px 0;">${displayTitle}</div>
                    <div style="font-size:2rem;color:#d4a853;">${daysDisplay}</div>
                    <div style="font-size:0.85rem;color:#aaa;margin-top:5px;">
                        Needs ${(milestone.remaining / 1000000).toFixed(1)}M more
                        ${etaText ? `· ETA: <span style="color:#fff;">${etaText}</span>` : ''}
                    </div>
                    <div style="font-size:0.75rem;color:#555;margin-top:4px;">~${Math.round(milestone.projectedDaily).toLocaleString()} streams/day projected</div>
                `;
                radarGrid.appendChild(card);
            });

            if (confidenceNote) {
                if (snap7 && snap30) {
                    confidenceNote.textContent = `${highCount} of 10 tracks have high-confidence predictions (real 7d + 30d data).`;
                    confidenceNote.style.color = '#4ade80';
                } else {
                    confidenceNote.textContent = 'Estimated only — historical snapshots will populate after first script run.';
                }
            }
        }

        // ── ADIM G2: Year-End 2026 Projection ────────────────────────
        renderEOYProjection(liveStats, snap7, snap30);

        // ── ADIM H: Doughnut Chart ────────────────────────────────────
        const doughnutCanvas = document.getElementById('albumShareChart');
        if (doughnutCanvas) {
            const ctx = doughnutCanvas.getContext('2d');
            new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ["Justified", "FutureSex/LoveSounds", "The 20/20 Experience", "20/20 Pt. 2", "Man of the Woods", "EITIW", "Orphan"],
                    datasets: [{
                        data: allAlbums.map(id => liveStats[id].total),
                        backgroundColor: allAlbums.map(id => eraColors[id]),
                        borderColor: '#050505',
                        borderWidth: 2,
                        hoverOffset: 10
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: window.innerWidth < 768 ? 'bottom' : 'right',
                            labels: {
                                color: '#fff',
                                font: { family: "'Space Grotesk', sans-serif", size: 11 },
                                padding: 15
                            }
                        },
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    let label = context.label || '';
                                    if (label.length > 20 && window.innerWidth < 768) label = label.substring(0, 17) + '...';
                                    if (label) label += ': ';
                                    if (context.raw !== null) label += new Intl.NumberFormat('en-US').format(context.raw);
                                    return label;
                                }
                            }
                        }
                    }
                }
            });
        }

        // ── ADIM I: AOD + YouTube hero cards ─────────────────────────
        const ARTIST_RATIO = 1.82;
        const totalAOD = Math.round(liveStats.TotalSpotify * ARTIST_RATIO);
        const aodEl = document.getElementById('jt-total-aod');
        if (aodEl) aodEl.textContent = (totalAOD / 1e9).toFixed(2) + 'B';

        // YouTube — data.json album-level + vault.json song-level ID'lerini BİRLEŞTİR, /api/youtube'a gönder.
        // ÖNEMLİ: Homepage (script.js getCombinedYtIds) ikisini de birleştiriyor; aynı toplamı
        // vermesi için burada da vault.json song-level ID'lerini dahil ediyoruz (yoksa ~1B fark çıkıyor).
        // Non-blocking: dashboard render'ını bekletmesin, gelince hero card'ı güncellesin.
        (async () => {
            try {
                const [dataJson, vaultJson] = await Promise.all([
                    fetch('data.json', { cache: 'no-cache' }).then(r => r.json()),
                    fetch('data/vault.json', { cache: 'no-cache' }).then(r => r.json()).catch(() => ({ songs: [] }))
                ]);
                const allIds = new Set();
                for (const alb of Object.values(dataJson.albums)) {
                    const ids = (alb.streams && alb.streams.youtubeVideoIds) || [];
                    ids.forEach(id => allIds.add(id));
                }
                for (const s of (vaultJson.songs || [])) {
                    const ids = (s.streams && s.streams.youtubeVideoIds) || s.youtubeVideoIds || [];
                    ids.forEach(id => allIds.add(id));
                }
                if (allIds.size > 0) {
                    const ytRes = await fetch(`/api/youtube?ids=${[...allIds].join(',')}`);
                    const ytData = await ytRes.json();
                    const ytTotal = ytData.views || 0;
                    const ytEl = document.getElementById('jt-total-youtube');
                    if (ytEl) ytEl.textContent = (ytTotal / 1e9).toFixed(2) + 'B';
                }
            } catch (e) {
                console.warn('[streams.js] YouTube views fetch failed:', e.message);
            }
        })();

        // ── ADIM J: Trend Line Chart ──────────────────────────────────
        buildTrendChart(trendSnapshots, liveStats.TotalSpotify);

    } catch (e) {
        console.error("Dashboard yüklenemedi:", e);
        const radarGrid = document.getElementById('milestone-radar');
        if (radarGrid) radarGrid.innerHTML = "Failed to load dynamic data. Check console.";
    }
}

// --- 7. SHARE CARD ---

const RANDOM_PICS = [
    'assets/random%20pics/IMG_7431.JPG', 'assets/random%20pics/IMG_7432.JPG',
    'assets/random%20pics/IMG_7433.JPG', 'assets/random%20pics/IMG_7435.JPG',
    'assets/random%20pics/IMG_7436.JPG', 'assets/random%20pics/IMG_7437.JPG',
    'assets/random%20pics/IMG_7438.JPG', 'assets/random%20pics/IMG_7439.JPG',
    'assets/random%20pics/IMG_7440.JPG', 'assets/random%20pics/IMG_7441.JPG',
    'assets/random%20pics/IMG_7442.JPG', 'assets/random%20pics/IMG_7443.JPG',
];

// Canlı veriden share card'ı doldur ve göster
window.generateShareCard = function() {
    const btn = document.getElementById('generate-card-btn');
    const wrapper = document.getElementById('share-card-wrapper');

    if (!_tracksData.length) {
        btn.textContent = 'Loading data...';
        setTimeout(() => { btn.textContent = 'Generate Card'; }, 2000);
        return;
    }

    const careerEl = document.getElementById('jt-total-career');
    document.getElementById('sc-career').textContent = careerEl ? careerEl.textContent : '—';

    const dailyEl = document.getElementById('jt-daily-career');
    document.getElementById('sc-daily').textContent = dailyEl ? dailyEl.textContent : '—';

    // Top Daily Track — o gün en yüksek daily stream'e sahip şarkı
    const topDaily = [..._tracksData].sort((a, b) => b.daily - a.daily)[0];
    if (topDaily) {
        let displayTopTitle = topDaily.title;
        if (displayTopTitle.toUpperCase().includes("CAN'T STOP THE FEELING!") && !displayTopTitle.toUpperCase().includes("FILM VERSION")) {
            displayTopTitle = "CAN'T STOP THE FEELING!";
        }
        document.getElementById('sc-top-track').textContent = displayTopTitle;
        document.getElementById('sc-top-track-total').textContent = '+' + topDaily.daily.toLocaleString('en-US');
    }

    // Tarih
    document.getElementById('sc-date').textContent = new Date().toLocaleDateString('en-US', {
        month: 'long', day: 'numeric', year: 'numeric'
    });

    // Rastgele fotoğraf — arka plan olarak göster
    const randomPic = RANDOM_PICS[Math.floor(Math.random() * RANDOM_PICS.length)];
    const scImg = document.getElementById('sc-photo');
    const scOverlay = document.getElementById('sc-overlay');
    const scHeaderGap = document.getElementById('sc-header-gap');
    if (scImg) {
        scImg.src = randomPic;
        scImg.style.display = 'block';
        if (scOverlay) scOverlay.style.display = 'block';
        // Fotoğraf varsa üst boşluğu artır (resmin görünmesi için)
        if (scHeaderGap) scHeaderGap.style.marginBottom = '130px';
    }

    wrapper.style.display = 'block';
    wrapper.scrollIntoView({ behavior: 'smooth', block: 'center' });
};

function _runHtml2Canvas(card) {
    html2canvas(card, {
        backgroundColor: '#0a0a0a',
        scale: 2,
        useCORS: true,
        logging: false
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = 'jt-stats-' + new Date().toISOString().split('T')[0] + '.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    });
}

window.downloadCard = function() {
    const card = document.getElementById('share-card');
    if (!card) return;
    if (typeof html2canvas !== 'undefined') { _runHtml2Canvas(card); return; }
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
    s.onload = () => _runHtml2Canvas(card);
    document.head.appendChild(s);
};

window.tweetStats = function() {
    const totalEl = document.getElementById('jt-total-career');
    const dailyEl = document.getElementById('jt-daily-career');
    const topDaily = [..._tracksData].sort((a, b) => b.daily - a.daily)[0];
    const ytdEl = document.getElementById('jt-ytd-growth');

    const total = totalEl ? totalEl.textContent : '?';
    const daily = dailyEl ? dailyEl.textContent : '?';
    const track = topDaily ? `${topDaily.title} (+${topDaily.daily.toLocaleString('en-US')})` : '';
    const ytd = ytdEl ? ytdEl.textContent : '';

    const text = `Justin Timberlake Spotify Stats 🎵\n\n` +
        `🌍 Total: ${total}\n` +
        `📈 Today: ${daily}\n` +
        `🔥 Top Daily: ${track}\n` +
        `📅 ${CURRENT_YEAR} YTD: ${ytd}\n\n` +
        `#JustinTimberlake #Spotify`;

    window.open('https://x.com/intent/tweet?text=' + encodeURIComponent(text), '_blank');
};

// --- 8. SPOTIFY DATA ---

async function loadSpotifyArtistData() {
    const monthlyEl   = document.getElementById('jt-spotify-monthly');
    const statusEl    = document.getElementById('jt-spotify-status');

    if (typeof SpotifyAPI === 'undefined') return;

    try {
        const artist = await SpotifyAPI.getArtist();
        const monthly = artist.monthly_listeners;

        if (monthly && monthlyEl) {
            monthlyEl.textContent = formatCompact(monthly);
            if (statusEl) statusEl.textContent = '● Live';
        } else {
            if (monthlyEl) monthlyEl.textContent = '—';
            if (statusEl)  statusEl.textContent = 'unavailable';
        }
    } catch (e) {
        console.warn('Spotify artist fetch failed:', e.message);
        if (monthlyEl) monthlyEl.textContent = '—';
        if (statusEl)  statusEl.textContent = 'unavailable';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initStreamsDashboard();
    loadSpotifyArtistData();
});
