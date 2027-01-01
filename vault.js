// ── 1. CONFIGURATION & MAPPING TABLES ──
const MY_DYNAMIC_API = typeof CONFIG !== 'undefined' ? CONFIG.MY_DYNAMIC_API : "";
const YOUTUBE_API_KEY = typeof CONFIG !== 'undefined' ? CONFIG.YOUTUBE_API_KEY : "";
const ARTIST_RATIO = 1.82; // Global AOD Multiplier for Spotify Streams (Updated for Catalog Hits)
const US_SHARE = 0.35;  // US Share (Updated for Global Artists)

const CERT_MAPPINGS = {
    "USA": { "Gold": 500000, "Platinum": 1000000, "Diamond": 10000000 },
    "UK": { 
        "album": { "Silver": 60000, "Gold": 100000, "Platinum": 300000 },
        "song": { "Silver": 200000, "Gold": 400000, "Platinum": 600000 }
    },
    // Pro-Música Brasil'in NACIONAL ve INTERNACIONAL için ayrı ölçekleri var;
    // JT uluslararası repertuar olduğu için her iki tablo da INTERNACIONAL.
    // Kaynak: pro-musicabr.org.br "Tabela de Níveis de Certificação"
    "Brazil": {
        "album": { "Gold": 20000, "Platinum": 40000, "Diamond": 160000 },
        "song":  { "Gold": 20000, "Platinum": 40000, "Diamond": 160000 }
    },
    "Germany": { 
        "album": { "Gold": 100000, "Platinum": 200000, "Diamond": 750000 },
        "song": { "Gold": 200000, "Platinum": 400000, "Diamond": 1000000 }
    }, 
    "Australia": { "Gold": 35000, "Platinum": 70000, "Diamond": 500000 },
    "Canada": { "Gold": 40000, "Platinum": 80000, "Diamond": 800000 },
    "Mexico": { "Gold": 30000, "Platinum": 60000, "Diamond": 300000 },
    "New Zealand": {
        "album": { "Gold": 7500,  "Platinum": 15000, "Diamond": 100000 },
        "song":  { "Gold": 15000, "Platinum": 30000, "Diamond": 300000 }
    },
    "Denmark": { 
        "album": { "Gold": 10000, "Platinum": 20000, "Diamond": 200000 },
        "song": { "Gold": 45000, "Platinum": 90000, "Diamond": 450000 }
    },
    "Poland": { "Gold": 10000, "Platinum": 20000, "Diamond": 100000 },
    // PROMUSICAE eşikleri dönemlere göre değişmiş; aşağıdaki tablo yalnızca
    // FALLBACK'tir (album 2009–2011, song 2009–2022 bandı). Tarihi bilinen
    // ödüllerde satır bazında "units" yazılmalı.
    //   Album : <2005-11 50k/100k · <2009-09 40k/80k · <2011-11 30k/60k · 2011-11+ 20k/40k
    //   Single: 2008 10k/20k · 2009+ 20k/40k · 2022+ 30k/60k · 2025-04+ 50k/100k
    "Spain": {
        "album": { "Gold": 30000, "Platinum": 60000, "Diamond": 600000 },
        "song":  { "Gold": 20000, "Platinum": 40000, "Diamond": 400000 }
    },
    "Italy": { "Gold": 25000, "Platinum": 50000, "Diamond": 500000 },
    "France": { "Gold": 100000, "Platinum": 200000, "Diamond": 600000 },
    "Netherlands": { "Gold": 40000, "Platinum": 80000, "Diamond": 200000 },
    "Switzerland": { "Gold": 15000, "Platinum": 30000, "Diamond": 100000 },
    "Sweden": {
        "album": { "Gold": 30000, "Platinum": 60000, "Diamond": 150000 },
        "song":  { "Gold": 20000, "Platinum": 40000, "Diamond": 400000 }
    },
    "Japan": { "Gold": 100000, "Platinum": 250000, "Diamond": 1000000 },
    "Belgium": {
        "album": { "Gold": 15000, "Platinum": 30000, "Diamond": 150000 },
        "song":  { "Gold": 10000, "Platinum": 20000, "Diamond": 200000 }
    },
    "Austria": {
        "album": { "Gold": 15000, "Platinum": 30000 },
        "song":  { "Gold": 15000, "Platinum": 30000 }
    },
    "Portugal": {
        "album": { "Gold": 7500, "Platinum": 15000 },
        "song":  { "Gold": 5000, "Platinum": 10000 }
    },
    "World": { "Silver": 500000, "Gold": 1000000, "Platinum": 2000000, "Diamond": 10000000 },
    
};

const COUNTRIES = ["USA", "UK", "Brazil", "Germany", "Australia", "Canada", "Mexico", "Other", "Ringtone"];

const ALBUM_COLORS = {
    "Justified": "#5dade2", "FutureSex/LoveSounds": "#e74c3c", "The 20/20 Experience": "#d4a853",
    "The 20/20 Experience – 2 of 2": "#c0962e",
    "Man of the Woods": "#e67e22", "Everything I Thought It Was": "#ca510f", "Orphan": "#bdc3c7"
};

const ALBUM_COVERS = {
    "Justified": "assets/justified.jpg", "FutureSex/LoveSounds": "assets/fsls.jpg", 
    "The 20/20 Experience": "assets/the20.jpg", "The 20/20 Experience – 2 of 2": "assets/the20pt2.jpg",
    "Man of the Woods": "assets/motw.jpg",
    "Everything I Thought It Was": "assets/eitiw.jpg", "Orphan": null
};

// Data States
let vaultData = { songs: [], albums: [] };
let nsyncAwards = null;
let jtData = null; // For base data.json including youtubeVideoIds and Orphan
let liveStreams = { albumRows: [], TotalSpotify: 0, tracks: {}, albums: {}, songs: {}, titles: {}, ids: [] };
// Vault albümü başına sertifika video toplamı (bkz. albumCertVideoIds)
const VAULT_ALBUM_YT = {};
let computedData = { songs: [], albums: [], nonSingles: [] };

let sortState = {
    albums: { col: 'global', asc: false },
    songs: { col: 'global', asc: false },
    nonSingles: { col: 'usLive', asc: false }
};

// ── 2. DATA FETCHING ──

async function fetchVaultData() {
    try {
        const [res, jtRes] = await Promise.all([
            fetch('data/vault.json', { cache: 'no-cache' }),
            fetch('data.json', { cache: 'no-cache' })
        ]);
        if (res.ok) vaultData = await res.json();
        if (jtRes.ok) jtData = await jtRes.json();
    } catch (e) {
        console.error("Failed to fetch vault or base data:", e);
    }
}

async function fetchNSYNCAwards() {
    try {
        const response = await fetch('data/nsync-certifications.json', { cache: 'no-cache' });
        if (!response.ok) return;
        const { albums, singles } = await response.json();
        nsyncAwards = [...albums, ...singles].flatMap(release => release.awards);
    } catch (error) {
        console.error('Failed to load *NSYNC certifications:', error);
    }
}

async function fetchLiveStreams() {
    if (!MY_DYNAMIC_API) return;
    try {
        const res = await fetch(MY_DYNAMIC_API);
        const html = await res.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        const rows = doc.querySelectorAll('table.addpos tbody tr');
        liveStreams.albumRows = [];
        rows.forEach(row => {
            const cols = row.querySelectorAll('td');
            if (cols.length >= 3) {
                let title = cols[0].textContent.trim();
                let val = parseInt(cols[1].textContent.replace(/,/g, ''), 10) || 0;
                if (!title) return;
                // Kworb feature track'lerini "* " ile işaretliyor; normalize etmezsek
                // aynı şarkı fallback bloklarında "yok" sanılıp ikinci kez ekleniyor.
                let lowerTitle = normalizeKworbTitle(title);

                // Track mapping
                liveStreams.tracks[lowerTitle] = val;
                liveStreams.titles[lowerTitle] = title;
                const idMatch = (cols[0].querySelector('a')?.getAttribute('href') || '')
                    .match(/track\/([A-Za-z0-9]{22})/);
                if (idMatch) liveStreams.ids.push(idMatch[1]);
                liveStreams.albumRows.push({ title, id: idMatch?.[1], total: val });

                // Album grouping logic
                const map = typeof SONG_TO_ALBUM_MAP !== 'undefined' ? SONG_TO_ALBUM_MAP : {};
                for (let key in map) {
                    // Anahtar da normalize edilmeli: lowerTitle "&"→"and" çevrildi,
                    // "Suit & Tie" anahtarı ham kalınca Suit & Tie'ın 380M stream'i
                    // hiçbir albüme bağlanmıyor, 20/20'nin SEA'sından düşüyordu.
                    if (lowerTitle.includes(normalizeKworbTitle(key))) {
                        let album = map[key];
                        liveStreams.albums[album] = (liveStreams.albums[album] || 0) + val;
                        break;
                    }
                }
            }
        });

        // Merge extra tracks fallback
        const radioTitle = 'Not A Bad Thing - Radio Edit';
        // Fallback anahtarları da canlı anahtarlarla AYNI normalizasyondan geçmeli;
        // yoksa Kworb bir yeniden adlandırma yaptığında (2026-08: "and" → "&")
        // "yok" sanılıp sentetik baseline gerçek sayının üzerine ekleniyor.
        const radioLower = normalizeKworbTitle(radioTitle);
        if (!liveStreams.tracks[radioLower]) {
            const baselineDate = '2026-05-24';
            const baselineTotal = 118_417_347;
            const dailyGrowth = 1_500;
            const days = Math.max(0, Math.round(
                (Date.now() - new Date(baselineDate + 'T00:00:00Z').getTime()) / 86400000
            ));
            const radioStreams = baselineTotal + days * dailyGrowth;
            liveStreams.tracks[radioLower] = radioStreams;
            liveStreams.titles[radioLower] = radioTitle;
            
            const albumName = "The 20/20 Experience – 2 of 2";
            liveStreams.albums[albumName] = (liveStreams.albums[albumName] || 0) + radioStreams;
        }

        // JT'nin Kworb sayfasında olmayan 4 Minutes sürümleri (bkz. four-minutes.js).
        // Aynı şarkının stream'i olduğu için mevcut anahtarın ÜZERİNE ekleniyor;
        // ayrı anahtar açmak normalizeKworbTitle çakışması yüzünden 540M'lik satırı
        // silerdi.
        if (typeof fetchFourMinutesExtras === 'function') {
            const extras = await fetchFourMinutesExtras(Object.values(liveStreams.titles));
            if (extras.total > 0) {
                const key = normalizeKworbTitle('4 Minutes (feat. Justin Timberlake and Timbaland)');
                liveStreams.tracks[key] = (liveStreams.tracks[key] || 0) + extras.total;
                if (!liveStreams.titles[key]) {
                    liveStreams.titles[key] = '4 Minutes (feat. Justin Timberlake and Timbaland)';
                }
                liveStreams.albums['Orphan'] = (liveStreams.albums['Orphan'] || 0) + extras.total;
            }
        }

        // JT'nin Kworb sayfasında HİÇ satırı olmayan ortak kayıtlar
        // (Where Is The Love? / Give It To Me / Rehab) — bkz. collab-streams.js.
        // 4 Minutes'ın aksine burada anahtar yok, o yüzden yenisini açıyoruz.
        // liveStreams.albums'a bilerek eklenmiyor (gerekçe modülün başında).
        if (typeof fetchCollabStreams === 'function') {
            const collabs = await fetchCollabStreams(Object.values(liveStreams.titles));
            collabs.forEach(c => {
                if (c.total <= 0) return;
                const key = normalizeKworbTitle(c.vaultTitle);
                if (liveStreams.tracks[key]) return;   // JT sayfasında zaten var
                liveStreams.tracks[key] = c.total;
                liveStreams.titles[key] = c.vaultTitle;
            });
        }

        // JT sayfasında OLAN şarkının RIAA ödülüne giren JT'siz sürümleri
        // (Love Never Felt So Good: MJ solo + Fedde Le Grand radio edit) —
        // bkz. collab-streams.js VERSION_ADDITIONS. Mevcut satırın üstüne eklenir.
        // liveStreams.albums'a eklenmiyor (gerekçe collab-streams.js başında).
        if (typeof fetchVersionAdditions === 'function') {
            const additions = await fetchVersionAdditions(liveStreams.ids);
            additions.forEach(c => {
                if (c.total <= 0) return;
                const key = normalizeKworbTitle(c.vaultTitle);
                liveStreams.tracks[key] = (liveStreams.tracks[key] || 0) + c.total;
                if (!liveStreams.titles[key]) liveStreams.titles[key] = c.vaultTitle;
            });
        }

        const loveSexMagicTitle = 'Love Sex Magic (feat. Justin Timberlake)';
        const loveSexMagicLower = normalizeKworbTitle(loveSexMagicTitle);
        if (!liveStreams.tracks[loveSexMagicLower]) {
            const baselineDate = '2026-06-30';
            const baselineTotal = 96_685_624;
            const dailyGrowth = 17_965;
            const days = Math.max(0, Math.round(
                (Date.now() - new Date(baselineDate + 'T00:00:00Z').getTime()) / 86400000
            ));
            const lsmStreams = baselineTotal + days * dailyGrowth;
            liveStreams.tracks[loveSexMagicLower] = lsmStreams;
            
            const albumName = "Orphan";
            liveStreams.albums[albumName] = (liveStreams.albums[albumName] || 0) + lsmStreams;
        }
    } catch (e) {
        console.error("Failed to fetch Kworb live streams:", e);
    }
}

// RIAA Digital Single kuralı: remix'ler ancak orijinalden en fazla 90 sn uzunsa
// single'ın sertifikasına birleştirilebiliyor. JT sayfasında olup bu sınırı aşan
// sürümler şarkının ünitesine sayılmaz (Kworb/streams toplamlarında kalırlar).
// Süreler 2026-11-24'te open.spotify.com'dan okundu; orijinal 235 sn.
const RIAA_NONCOMBINABLE_VERSIONS = new Set([
    'love never felt so good - dm-fk classic tribute mix',   // 504 sn
    'love never felt so good - dm epic dub mix'              // 474 sn
]);

function getTrackSpotify(title) {
    // liveStreams.tracks anahtarları normalizeKworbTitle'dan geçiyor ("&" → "and").
    // vault.json başlığını ("Suit & Tie") ham bırakırsak substring eşleşmesi kaçar.
    const tLower = normalizeKworbTitle(title);
    let sum = 0;
    let found = false;
    for (let k in liveStreams.tracks) {
        if (RIAA_NONCOMBINABLE_VERSIONS.has(k)) continue;
        if (k.includes(tLower) || tLower.includes(k)) {
            sum += liveStreams.tracks[k];
            found = true;
        }
    }
    return found ? sum : 0;
}

// Sertifikaya SAYILMAYAN video ID'leri. Bunlar Total YouTube gösteriminde (script.js,
// streams.js) sayılmaya devam eder; sadece RIAA ünite hesabından (calculateUSALive)
// çıkarılır. RIAA single/album sertifikası şarkının resmi audio/video on-demand
// stream'lerini sayar; canlı performans, behind-the-scenes, making-of, "first listen",
// trailer/teaser, fan videoları bu kapsamda DEĞİL.
const CERT_EXCLUDED_VIDEO_IDS = new Set([
    "-WCnpZruNoo", // Mirrors (Live on SNL)
    "0umrvtA_pNc", // Suit & Tie (Live on SNL)
    "1Iw340-lV64", // Say Something (Live From Jimmy Fallon)
    "2HBJpnMKSm4", // Supplies (Live From Jimmy Fallon)
    "2z2NsE8ZfEs", // Making Of SexyBack
    "4WITkm-FFKo", // Better Days (2021 Inauguration Performance)
    "4onPsBIPUbY", // Rock Your Body & CSTF (Eurovision 2016 live)
    "6sixT068YsQ", // Man of the Woods (Behind The Album)
    "7bDFD_WcU9I", // Say Something / Midnight Summer Jam (Live BRITs 2018)
    "DJ7lTFQAOz0", // Filthy (Super Bowl LII Halftime Performance)
    "DSCZC4DKQwM", // CSTF (Anna Kendrick First Listen)
    "Z5Ylu4tRgk8", // Filthy (Behind The Song)
    "OB4VMLgKkV8", // CSTF (Kunal Nayyar First Listen)
    "JbxAmx7sAyE", // What Goes Around (Official Trailer)
    "U1ePoiXxJPE", // CSTF (James Corden First Listen)
    "bVU-MmJZFFA", // MAN OF THE WOODS (Behind The Album)
    "dmk0u5j4cxk", // CSTF (Official Video Teaser)
    "eAeteudJ5g0", // Not A Bad Thing (Fan Video)
    "jZkaxAjOH6o", // CSTF (Ron Funches First Listen)
    "oGLzeAC3ssU", // The Man of the Woods (Behind The Tour)
    "p5RobDomh5U", // CSTF (First Listen)
    "saqEIocK0xc", // CSTF (Icona Pop First Listen)
    "tMkwQFlAhMA", // Say Something (First Take)
    "v6xUgawDQB0", // Pepsi Super Bowl LII Halftime Show (Live)
    "Ii7aOjjJAxw", // *NSYNC scene from Trolls Band Together (film klibi)
    "F0B7HDiY-10", // IVE - After LIKE (JT ile alakasız, yanlış maplenmiş)
]);

// Yalnızca SERTİFİKAYA sayılan ek videolar (vault.json `cert_extra_youtube`).
// youtubeVideoIds'e yazılmıyorlar çünkü o liste ana sayfa ve streams'te JT'nin
// kariyer YouTube toplamına da ekleniyor — LNFSG'nin MJ solo klibi JT'nin değil.
// evidence + source yoksa blok yok sayılır (us_share ile aynı kural).
function certExtraYoutubeIds(song) {
    const block = song && song.cert_extra_youtube;
    if (!block) return [];
    if (!block.evidence || !block.source || !block.videos) {
        console.warn(`[vault] ${song.id}: cert_extra_youtube evidence/source eksik, yok sayıldı`);
        return [];
    }
    return filterCertVideoIds(Object.keys(block.videos));
}

function filterCertVideoIds(ids) {
    return (ids || []).filter(id => !CERT_EXCLUDED_VIDEO_IDS.has(id));
}

async function fetchRealYouTubeViews(ids) {
    const url = `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${ids.join(',')}&key=${YOUTUBE_API_KEY}`;
    try {
        const res = await fetch(url);
        const data = await res.json();
        if (data.error) {
            console.warn('[YouTube API error]', data.error.code, data.error.message, 'ids:', ids);
            return 0;
        }
        if (!data.items || data.items.length === 0) {
            console.warn('[YouTube API] no items returned for ids:', ids);
            return 0;
        }
        if (data.items.length < ids.length) {
            const returned = new Set(data.items.map(i => i.id));
            const missing = ids.filter(id => !returned.has(id));
            console.warn('[YouTube API] missing/private video IDs:', missing);
        }
        return data.items.reduce((sum, item) => sum + parseInt(item.statistics.viewCount || 0), 0);
    } catch (e) {
        console.warn('[YouTube API] fetch failed:', e.message, 'ids:', ids);
        return 0;
    }
}

// ── 3. CALCULATION ENGINE ──

function parseCertString(certStr, country, itemType = 'song', itemId = '') {
    if (!certStr || certStr === "None") return 0;
    
    // NOT: mapping burada yoksa erken çıkılmaz. "Other", "Others", "Ireland",
    // "Norway" gibi eşik tablosu olmayan pazarlar ham "NNNN units" yazıyor ve
    // erken return o değerleri sessizce 0'a düşürüyordu.
    let mapping = CERT_MAPPINGS[country];

    // Generic threshold selection for countries with album/song distinction
    if (mapping && mapping.album && mapping.song) {
        mapping = mapping[itemType] || mapping['song'];
    }

    // Canada Legacy Rule: Justified & FSLS use older 50k/100k thresholds
    if (country === 'Canada' && (itemId === 'Justified' || itemId === 'FutureSex/LoveSounds')) {
        mapping = { "Gold": 50000, "Platinum": 100000, "Diamond": 1000000 };
    }

    // Support for combined certifications (e.g., "Platinum + Gold")
    const parts = certStr.split('+').map(p => p.trim());
    let totalUnits = 0;

    parts.forEach(part => {
        // Support for raw units (e.g., "100000 units" or "330k units")
        const unitMatch = part.match(/^([\d\.]+)k?\s*units?$/i);
        if (unitMatch) {
            let val = parseFloat(unitMatch[1]);
            if (part.toLowerCase().includes('k')) val *= 1000;
            totalUnits += val;
            return;
        }

        // İsimli seviye ("Gold", "2x Platinum") ancak eşik tablosu varsa çözülebilir
        if (!mapping) return;

        let multiplier = 1;
        let type = part;

        const match = part.match(/^(\d+)x\s+(.+)$/i);
        if (match) {
            multiplier = parseInt(match[1]);
            type = match[2];
        }
        
        // Ensure type is capitalized correctly for mapping lookup
        type = type.charAt(0).toUpperCase() + type.slice(1).toLowerCase();

        if (mapping[type]) {
            totalUnits += (mapping[type] * multiplier);
        }
    });

    return totalUnits;
}

// ── Ölçülmüş ABD payı ────────────────────────────────────
//
// US_SHARE / 0.27 dönem sabitleri kataloğun tamamını tarif edemiyor: aynı
// sanatçının bir kaydı ABD merkezli (Suit & Tie — Jay-Z'li, dışarıda tutmadı),
// bir başkası küresel (CAN'T STOP THE FEELING! — Trolls). Tek sabit pay
// ikisini aynı anda anlatamıyor; ABD merkezli olanı sistematik olarak eziyor.
//
// Çözüm düz bir çarpan DEĞİL — o, kanıtı olmayan şarkıları da şişirirdi.
// Çözüm: pay şarkı bazında, ve YALNIZCA ölçümü olan şarkıda yazılır.
// Kanıtı olmayan her satır dönem sabitinde kalır. İki kanıt sınıfı var:
//
//   luminate_week — yayınlanmış MUTLAK ABD haftalık stream sayısı (Billboard/
//     Luminate). Aynı haftanın global Spotify artışını kendi Firestore
//     snapshot'larımızdan çıkarıp oranı doğrudan ölçüyoruz. Yüzde değişim
//     yayınlayan haberler İŞE YARAMAZ; mutlak sayı şart.
//
//   riaa_floor — ödülün dayattığı taban. N× Platin "o tarihte en az N milyon
//     ünite vardı" demek; pure sales çıkarılınca geriye olması ZORUNLU ABD
//     stream sayısı kalıyor. Model bundan azını görüyorsa düşük hesapladığı
//     kanıtlanmış olur. Bu bir ALT SINIR: ödül geçmişte verildi (stream'ler o
//     günden beri büyüdü) ve RIAA YouTube UGC'yi de sayıyor, biz saymıyoruz.
//
// Tabanın üstüne çıkılmaz — pay her zaman kanıtın izin verdiği en düşük
// değere aşağı yuvarlanır. Bu yüzden riaa_floor satırları bugünün ekranını
// değiştirmez (USA kolonu zaten max(live, cert)); yaptıkları şey o şarkıları
// donmuş olmaktan çıkarıp bundan sonraki stream'lere kredi vermek.
//
// Açıkça belirtilen model_assumption yalnızca single tahmininde kullanılır.
// Ölçüm ve sertifika tabanı için kaynak ve gerekçe gerekir.
const US_SHARE_BASES = new Set(['luminate_week', 'riaa_floor']);

function resolveUSShare(item, includeAssumptions = false) {
    const ov = item && item.us_share;
    if (!ov) return null;
    if (typeof ov.value !== 'number' || !(ov.value > 0) || ov.value > 1) {
        console.warn('[us_share] geçersiz value, yok sayıldı:', item.id, ov.value);
        return null;
    }
    if (ov.basis === 'model_assumption') return includeAssumptions ? ov.value : null;
    if (!US_SHARE_BASES.has(ov.basis) || !ov.evidence || !ov.source) {
        console.warn('[us_share] kanıt eksik (basis/evidence/source), yok sayıldı:', item.id);
        return null;
    }
    return ov.value;
}

// data.json iki 20/20 cildini tek kayıtta tutuyor; YouTube listesi ikisinin
// videolarını birlikte içeriyor. Kendi video ID'si olmayan bir şarkının video payı
// bu havuzdan, havuzun AİT OLDUĞU stream toplamına (iki cilt birlikte) göre
// verilmeli. Eskiden yalnızca part 1'in Spotify'ına bölünüyordu: iki cildin
// videolarını tek cildin stream'ine oranlamak, kendi YT'si olmayan şarkılara
// orantısız pay veriyordu.
const COMBINED_JT_ALBUMS = { 'The 20/20 Experience \u2013 2 of 2': 'The 20/20 Experience' };

function albumVideoPool(albumId) {
    if (!albumId || !jtData) return null;
    const key = COMBINED_JT_ALBUMS[albumId] || albumId;
    const data = jtData.albums[key];
    if (!data || !data.streams) return null;
    let spot = liveStreams.albums[key] || 0;
    for (const [part, parent] of Object.entries(COMBINED_JT_ALBUMS)) {
        if (parent === key) spot += liveStreams.albums[part] || 0;
    }
    return { youtube: data.streams.youtube || 0, spot };
}

// RIAA albüm TEA'sı albümdeki BÜTÜN şarkıların satışlarını sayar (10 şarkı = 1
// albüm). Vault yalnızca single'ları tutuyor; albümün geri kalanı TEA'ya hiç
// girmiyordu. extra_track_sales_us, vault'ta satırı olmayan şarkıların ABD
// download toplamını kaynağıyla birlikte taşır. us_share ile aynı disiplin:
// kanıtsız blok yok sayılır.
// Bir vault albümünün sertifikaya sayılan video ID'leri: data.json'daki albüm
// listesi + vault albümünün kendi youtubeVideoIds'i, EKSİ başka bir vault
// albümünün sahiplendiği videolar. data.json 20/20'nin iki cildini tek listede
// tutuyor; 2 of 2'nin videoları (TKO, Not a Bad Thing, Take Back the Night)
// 2026-09'a kadar part 1'in SEA'sına sayılıyordu, 2 of 2'ye hiç video
// düşmüyordu.
function albumCertVideoIds(albumId) {
    if (!vaultData) return [];
    const self = vaultData.albums.find(a => a.id === albumId) || {};
    const base = (jtData && jtData.albums[albumId] && jtData.albums[albumId].streams &&
                  jtData.albums[albumId].streams.youtubeVideoIds) || [];
    const claimed = new Set();
    vaultData.albums.forEach(a => {
        if (a.id !== albumId) (a.youtubeVideoIds || []).forEach(id => claimed.add(id));
    });
    const ids = [...new Set([...base, ...(self.youtubeVideoIds || [])])].filter(id => !claimed.has(id));
    return filterCertVideoIds(ids);
}

function resolveExtraTrackSales(album) {
    const x = album && album.extra_track_sales_us;
    if (!x) return 0;
    if (typeof x.value !== 'number' || !(x.value >= 0) || !x.evidence || !x.source) {
        console.warn('[extra_track_sales_us] kanıt eksik, yok sayıldı:', album.id);
        return 0;
    }
    return x.value;
}

// US album eligibility only. Keep the full catalog for single awards and stream charts.
// Standard recordings plus the additional recordings on deluxe editions.
// https://www.legacyrecordings.com/releases/futuresex-lovesounds-deluxe-edition-cd-dvd-digipak/
const RIAA_ALBUM_EDITIONS = {
    'Justified': {
        standard: ["Señorita", "Like I Love You", "(Oh No) What You Got", "Take It From Here",
            "Cry Me a River", "Rock Your Body", "Nothin' Else", "Last Night", "Still On My Brain",
            "(And She Said) Take Me Now", "Right For Me", "Let's Take a Ride", "Never Again"]
    },
    'FutureSex/LoveSounds': {
        standard: ["FutureSex / LoveSound", "SexyBack", "Sexy Ladies", "Medley: Let Me Talk to You / My Love",
            "LoveStoned / I Think She Knows Interlude", "What Goes Around.../...Comes Around (Interlude)",
            "Chop Me Up", "Damn Girl", "Summer Love", "Set the Mood Prelude / Until the End of Time",
            "Losing My Way", "(Another Song) All Over Again"],
        deluxe: ["Medley: Sexy Ladies / Let Me Talk to You (Prelude)", "My Love",
            "Medley: Summer Love / Set the Mood (Prelude)", "Until the End of Time",
            "Until the End of Time (with Beyoncé)",
            "SexyBack (feat. Missy Elliott & Timbaland) - DJ Wayne Williams Ol' Skool Remix",
            "Sexy Ladies (feat. 50 Cent) - Remix"]
    },
    'The 20/20 Experience': {
        standard: ["Pusher Love Girl", "Suit & Tie", "Don't Hold the Wall", "Strawberry Bubblegum",
            "Tunnel Vision", "Spaceship Coupe", "That Girl", "Let the Groove Get In", "Mirrors", "Blue Ocean Floor"],
        deluxe: ["Dress On", "Body Count"]
    },
    'The 20/20 Experience – 2 of 2': {
        standard: ["Gimme What I Don't Know (I Want)", "True Blood", "Cabaret", "TKO", "Take Back the Night",
            "Murder", "Drink You Away", "You Got It On", "Amnesia", "Only When I Walk Away", "Not a Bad Thing"],
        deluxe: ["Blindness", "Electric Lady"]
    },
    'Man of the Woods': {
        standard: ["Filthy", "Midnight Summer Jam", "Sauce", "Man of the Woods", "Higher Higher", "Wave",
            "Supplies", "Morning Light", "Say Something", "Hers (interlude)", "Flannel", "Montana",
            "Breeze Off the Pond", "Livin' Off the Land", "The Hard Stuff", "Young Man"]
    },
    'Everything I Thought It Was': {
        standard: ["Memphis", "F**kin' Up The Disco", "No Angels", "Play", "Technicolor", "Drown", "Liar",
            "Infinity Sex", "Love & War", "Sanctified", "My Favorite Drug", "Flame", "Imagination",
            "What Lovers Do", "Selfish", "Alone", "Paradise", "Conditions"]
    }
};

function riaaRecordingKey(title) {
    // Remove a trailing credit only. Preserve version names, medleys and remix credits.
    return normalizeKworbTitle(title).replace(/\s*\(feat\. [^()]+\)$/, '')
        .replace(/[’]/g, "'").replace(/…/g, '...').replace(/\s*\/\s*/g, '/');
}

function riaaAlbumKeys(albumId) {
    const { standard = [], deluxe = [] } = RIAA_ALBUM_EDITIONS[albumId] || {};
    return new Set([...standard, ...deluxe].map(riaaRecordingKey));
}

function riaaAlbumRecordings(albumId, rows) {
    const allowed = riaaAlbumKeys(albumId);
    const recordings = new Map();
    const seenIds = new Set();
    for (const { title, id, total } of rows) {
        const key = riaaRecordingKey(title);
        if (!allowed.has(key) || (id && seenIds.has(id))) continue;
        if (id) seenIds.add(id);
        recordings.set(key, Math.max(recordings.get(key) || 0, total));
    }
    return recordings;
}

function calculateUSALive(item, type = 'song') {
    const pureSalesUS = item.pure_sales_us || 0;
    
    // Era-based US Share adjustment (Pre-2016 catalog vs Newer)
    let effectiveUSShare = US_SHARE;
    const era = type === 'song' ? item.album_id : item.id;
    const pre2016Eras = ["Justified", "FutureSex/LoveSounds", "The 20/20 Experience", "The 20/20 Experience – 2 of 2"];
    const post2016Orphans = ["Stay With Me", "Better Place", "The Other Side", "True Colors", "Hair Up", "Soulmate"];

    if (pre2016Eras.includes(era) || (era === "Orphan" && !post2016Orphans.includes(item.title))) {
        effectiveUSShare = 0.27;
    }

    const shareOverride = resolveUSShare(item, type === 'song');
    if (shareOverride !== null) effectiveUSShare = shareOverride;

    if (type === 'song') {
        const globalSpot = getTrackSpotify(item.title);
        const usAudio = (globalSpot * ARTIST_RATIO) * effectiveUSShare; 
        
        let usVideo = 0;
        if (liveStreams.songs[item.id]) {
            // Per-song YouTube views (used for orphan tracks and any song with direct YT data)
            usVideo = liveStreams.songs[item.id] * effectiveUSShare;
        } else {
            // Kendi video ID'si olmayan şarkı: albümün video havuzundan, havuzun
            // ait olduğu stream toplamına göre pay alır (bkz. albumVideoPool).
            const pool = albumVideoPool(item.album_id);
            if (pool && pool.youtube && pool.spot > 0) {
                usVideo = pool.youtube * (globalSpot / pool.spot) * effectiveUSShare;
            }
        }
        
        // RIAA Song Formula: (Total US Streams / 150) + Pure Sales
        const totalUSStreams = usAudio + usVideo;
        return Math.floor((totalUSStreams / 150) + pureSalesUS);
    } else {
        const recordings = riaaAlbumRecordings(item.id, liveStreams.albumRows);
        const globalSpot = [...recordings.values()].reduce((sum, count) => sum + count, 0);
        const usAudio = (globalSpot * ARTIST_RATIO) * effectiveUSShare;
        
        let ytViews = 0;
        if (VAULT_ALBUM_YT[item.id] !== undefined) {
            ytViews = VAULT_ALBUM_YT[item.id];
        } else if (jtData && jtData.albums[item.id] && jtData.albums[item.id].streams) {
            ytViews = jtData.albums[item.id].streams.youtube || 0;
        }
        const usVideo = ytViews * effectiveUSShare;
        
        // Ölçülmüş ABD payı olan şarkılar albüm SEA'sında da o payla sayılır.
        // Albüm tek bir dönem payı kullanıyor; Suit & Tie'ın stream'leri Luminate'le
        // ölçülmüş 0.5895 yerine 0.27 ile giriyordu. Yalnızca FARK eklenir: şarkının
        // stream'leri albüm toplamında zaten dönem payıyla var. Video yalnızca
        // şarkının klibi albümün sertifika video listesindeyse düzeltilir.
        const albumYtIds = new Set(albumCertVideoIds(item.id));
        const allowed = riaaAlbumKeys(item.id);
        const songsByRecording = new Map();
        for (const song of vaultData.songs) {
            if (song.album_id !== item.id) continue;
            const title = {
                'What Goes Around': 'What Goes Around.../...Comes Around (Interlude)',
                'LoveStoned': 'LoveStoned / I Think She Knows Interlude'
            }[song.title] || song.title;
            const key = riaaRecordingKey(title);
            if (!allowed.has(key)) continue;
            const previous = songsByRecording.get(key);
            if (!previous || (song.pure_sales_us || 0) > (previous.pure_sales_us || 0)) {
                songsByRecording.set(key, song);
            }
        }
        let measuredDelta = 0;
        let albumTrackSales = 0;
        songsByRecording.forEach((s, key) => {
            albumTrackSales += s.pure_sales_us || 0;
            const measured = resolveUSShare(s);
            if (measured === null) return;
            const songIds = filterCertVideoIds((s.streams && s.streams.youtubeVideoIds) || s.youtubeVideoIds);
            const videoInAlbum = songIds.length > 0 && songIds.every(id => albumYtIds.has(id));
            const yt = videoInAlbum ? (liveStreams.songs[s.id] || 0) : 0;
            const audio = recordings.get(key) || 0;
            measuredDelta += (audio * ARTIST_RATIO + yt) * (measured - effectiveUSShare);
        });

        // RIAA Album Formula: (Total US Streams / 1500) + Pure Sales + (Track Sales / 10)
        const sea = (usAudio + usVideo + measuredDelta) / 1500;
        
        // Vault'ta satırı olmayan albüm şarkıları (bkz. resolveExtraTrackSales)
        albumTrackSales += resolveExtraTrackSales(item);
        const tea = albumTrackSales / 10;
        
        return Math.floor(pureSalesUS + sea + tea);
    }
}

function getRiaalEligibility(units) {
    let platCount = Math.floor(units / 1000000);
    if (units >= 10000000) return { label: `${Math.floor(units/10000000)}x Diamond`, isDiamond: true, platCount };
    if (units >= 1000000)  return { label: `${platCount}x Platinum`, isDiamond: false, platCount };
    if (units >= 500000)   return { label: "Gold", isDiamond: false, platCount: 0 };
    return { label: "None", isDiamond: false, platCount: 0 };
}

function quantizeRIAAUnits(units) {
    if (units < 500000) return 0;
    if (units < 1000000) return 500000;
    return Math.floor(units / 1000000) * 1000000;
}

// ── Sertifika değeri çözümleme ───────────────────────────────
//
// official_certifications içindeki bir ülke değeri üç biçimden biri olabilir:
//
//   "Gold"                                          eski biçim, eşik tablosundan hesaplanır
//   { level, units, metric, certified_at }          ödülün resmî ünite değeri saklanır
//   [ {...}, {...} ]                                aynı ülkede birden fazla ödül
//
// `units` doluysa eşik tablosu HİÇ kullanılmaz. Bunun sebebi eşiklerin
// ülkeye değil, ülke × format × dönem'e bağlı olması: Almanya'da eşik
// eserin ÇIKIŞ tarihine göre belirlenir (BVMI: "Die Auszeichnungsschwellen
// richten sich nach dem Veröffentlichungsdatum des Tonträgers, nicht nach
// dem Zertifizierungsdatum"), tek düz tabloyla doğru sonuç alınamaz.
//
// `metric` satış tipi değilse (stream ödülü, PLN gelir eşiği) ünite
// toplamına GİRMEZ — ödül olarak saklanır ve gösterilir, ama satış
// ünitesiymiş gibi toplanmaz.

const SALES_METRICS = new Set([
    'sales_equivalent', 'paid_downloads', 'physical_units', 'raw_units'
]);

function resolveCert(value, country, itemType = 'song', itemId = '') {
    if (!value || value === 'None') return [];
    if (typeof value === 'string') {
        return [{ level: value, metric: 'sales_equivalent',
                  units: parseCertString(value, country, itemType, itemId) }];
    }
    if (Array.isArray(value)) {
        return value.flatMap(v => resolveCert(v, country, itemType, itemId));
    }
    if (typeof value === 'object') {
        const metric = value.metric || 'sales_equivalent';
        const units = typeof value.units === 'number'
            ? value.units
            : parseCertString(value.level, country, itemType, itemId);
        // format: aynı eserin ayrı ürün olarak sertifikalanmış sürümleri.
        // "ringtone" (mastertone) kendi eşik tablosuna sahip AYRI bir üründür ve
        // single sertifikasının yerine geçmez — ikisi birlikte sayılır. Bu yüzden
        // ringtone ödülleri single eşiğiyle hesaplanmaz, units'leri açık yazılır.
        const format = value.format || 'single';
        return [{ level: value.level, metric, units, format, certified_at: value.certified_at }];
    }
    return [];
}

/**
 * Ülke kolonuna giren ünite: satış metriği + zil sesi DIŞI formatlar.
 * Zil sesi ayrı bir ürün olduğu için kendi kolonunda toplanır (bkz. ringtoneUnits),
 * ama genel toplama yine dahil edilir.
 */
function certUnits(value, country, itemType = 'song', itemId = '') {
    return resolveCert(value, country, itemType, itemId)
        .filter(a => SALES_METRICS.has(a.metric) && a.format !== 'ringtone')
        .reduce((sum, a) => sum + a.units, 0);
}

/** Zil sesi (mastertone) ödüllerinin ünitesi — ayrı kolonda gösterilir. */
function ringtoneUnits(value, country, itemType = 'song', itemId = '') {
    return resolveCert(value, country, itemType, itemId)
        .filter(a => SALES_METRICS.has(a.metric) && a.format === 'ringtone')
        .reduce((sum, a) => sum + a.units, 0);
}

/** Toplama girmeyen ödüller (stream eşiği, gelir eşiği). Ayrı gösterilir. */
function nonSalesAwards(value, country, itemType = 'song', itemId = '') {
    return resolveCert(value, country, itemType, itemId)
        .filter(a => !SALES_METRICS.has(a.metric));
}

/** Rozet için okunabilir seviye metni — obje ve dizi biçimlerini de karşılar. */
const FORMAT_LABELS = { ringtone: 'zil sesi', video: 'video', album: 'albüm' };

function certLabel(value) {
    if (!value || value === 'None') return value;
    if (typeof value === 'string') return value;
    if (Array.isArray(value)) return value.map(certLabel).filter(Boolean).join(' + ');
    if (typeof value === 'object') {
        if (value.format === 'ringtone') return '';   // ayrı kolonda gösteriliyor
        const note = FORMAT_LABELS[value.format];
        return (value.level || '') + (note ? ` (${note})` : '');
    }
    return '';
}

// Yalnızca GERÇEK ödüller: ABD kolonu canlı stream'lerden türeyen "eligible"
// rakamı taşıyor ve bunun bir kısmı hiçbir zaman sertifika edilmedi. Karşılaştırma
// yapılabilir olan sayı budur — başka sanatçıların certified units'i de yalnızca
// verilmiş ödülleri sayar.
function certifiedAwardsOnly(items, itemType) {
    return items.reduce((sum, i) => {
        let row = 0;
        COUNTRIES.forEach(c => { if (c !== 'USA') row += i.cMap[c] || 0; });
        // ABD kolonu yerine ABD'nin SAKLI sertifikası
        row += certUnits((i.official_certifications || {})['USA'], 'USA', itemType, i.id);
        return sum + row;
    }, 0);
}

// ABD dışı sertifikalı ünite. USA kolonunu düşmek yetmiyor: Ringtone kolonu
// ayrı bir kolon ama içeriğinin 6,1M'i ABD Mastertone ödülü. Onu da düşmezsek
// "ABD dışı" dediğimiz rakam ABD satışı taşır.
function outsideUS(items, itemType) {
    return items.reduce((sum, i) => {
        let row = 0;
        COUNTRIES.forEach(c => { if (c !== 'USA') row += i.cMap[c] || 0; });
        row -= ringtoneUnits((i.official_certifications || {})['USA'], 'USA', itemType, i.id);
        return sum + row;
    }, 0);
}

// ── "Other" kolonu dökümü ──
// Other tek bir sayı olarak 20+ pazarı gizliyor. Hücre tıklanınca satırın
// altına hangi ülkeden kaç ünite geldiğini listeleyen bir detay satırı açılır.
const OTHER_BREAKDOWNS = {};

function otherCell(item, kind) {
    const val = item.cMap.Other;
    const style = 'font-weight:700;color:var(--accent-color)';
    if (!(val > 0)) return `<td class="text-center" style="${style}">None</td>`;
    const key = kind + '::' + (item.id || item.title);
    OTHER_BREAKDOWNS[key] = item.otherParts || [];
    const n = OTHER_BREAKDOWNS[key].length;
    return `<td class="text-center" style="${style}">
        <button type="button" class="other-toggle" data-key="${key}"
                onclick="toggleOtherBreakdown(this)"
                title="${n} markets — show breakdown">${val.toLocaleString()}<span class="other-caret">▾</span></button>
    </td>`;
}

function toggleOtherBreakdown(btn) {
    const row = btn.closest('tr');
    const next = row.nextElementSibling;
    if (next && next.classList.contains('other-detail-row')) {
        next.remove();
        btn.classList.remove('open');
        return;
    }
    const parts = OTHER_BREAKDOWNS[btn.dataset.key] || [];
    const items = parts.map(p => `
        <li>
            <span class="odt-country"><span class="odt-flag">${flagFor(p.country)}</span>${p.country}</span>
            <span class="odt-level">${p.label && p.label !== 'None' ? p.label : '—'}</span>
            <span class="odt-units">${p.units.toLocaleString()}</span>
        </li>`).join('');
    const detail = document.createElement('tr');
    detail.className = 'other-detail-row';
    detail.innerHTML = `<td colspan="${row.children.length}">
        <div class="other-detail">
            <div class="odt-head">“Other” breakdown — ${parts.length} markets</div>
            <ul class="odt-list">${items}</ul>
        </div>
    </td>`;
    row.after(detail);
    btn.classList.add('open');
}

function getBadgeHTML(certValue, _isLive = false, isDiamondActive = false, platCount = 0) {
    const certStr = certLabel(certValue);
    if (!certStr || certStr === "None" || certStr === "") return `<span class="badge badge-none">—</span>`;
    
    let cls = "badge-platinum";
    let lower = certStr.toLowerCase();
    let emoji = "💿";
    
    if (lower.includes("diamond"))       { cls = "badge-diamond";   emoji = "💎"; }
    else if (lower.includes("platinum")) { cls = "badge-platinum";  emoji = "💿"; }
    else if (lower.includes("gold"))     { cls = "badge-gold";      emoji = "📀"; }
    else if (lower.includes("silver"))   { cls = "badge-silver";    emoji = "🥈"; }

    let glow = (cls === "badge-diamond" || isDiamondActive) ? "diamond-glow" : "";
    
    let html = `<span class="badge ${cls} ${glow}">${certStr} ${emoji}</span>`;
    
    // Show platinum equivalent below diamond if not exactly 10x
    if (lower.includes("diamond") && platCount > 0 && platCount !== 10) {
        html += `<div class="text-[10px] text-gray-400 mt-1">${platCount}x Platinum 💿</div>`;
    }
    
    return html;
}

// RIAA'da 10× Platin = Diamond. Vault ödülü "10x Platinum" diye saklıyor
// (sicildeki yazımla aynı, parseCertString de bunu okuyor); yalnızca rozet
// metni Diamond'a çevriliyor, ünite hesabına dokunulmuyor. 10×'tan büyükse
// rozetin altında platin karşılığı da yazılır (getBadgeHTML platCount).
function usCertBadgeHTML(value) {
    const m = /^(\d+)x Platinum$/i.exec(certLabel(value) || '');
    const n = m ? Number(m[1]) : 0;
    if (n >= 10) {
        const label = n >= 20 ? `${Math.floor(n / 10)}x Diamond` : 'Diamond';
        return getBadgeHTML(label, false, true, n);
    }
    return getBadgeHTML(value);
}

// ── 4. RENDER ENGINE ──

function computeAllData() {
    // Albums
    computedData.albums = vaultData.albums.map(a => {
        const rawUsLive = calculateUSALive(a, 'album');
        let officialSum = 0;
        let certTotal = 0;
        let cMap = {};
        
        // Manual 7 + Dynamic World Calculation
        const MAIN_7 = ["USA", "UK", "Brazil", "Germany", "Australia", "Canada", "Mexico"];
        
        // Use higher of live eligibility or official certification for USA
        const officialUSA = certUnits((a.official_certifications || {})['USA'], 'USA', 'album', a.id);
        const usaMax = Math.max(rawUsLive, officialUSA);
        const usaFinal = quantizeRIAAUnits(usaMax);

        cMap['USA'] = usaFinal;
        certTotal += usaFinal;

        // Process Other Major Countries
        MAIN_7.filter(c => c !== 'USA').forEach(c => {
            let val = certUnits((a.official_certifications || {})[c], c, 'album', a.id);
            cMap[c] = val;
            certTotal += val;
            officialSum += val;
        });

        // Other (Aggregation of ALL other markets)
        let otherVal = 0;
        // Other kolonunun dökümü: hangi ülkeden kaç ünite geldiği tabloda
        // açılabilsin diye satır bazında saklanıyor (bkz. renderOtherCell).
        const otherParts = [];
        for (let market in (a.official_certifications || {})) {
            if (!MAIN_7.includes(market) && market !== 'Other' && market !== 'World') {
                const mv = certUnits(a.official_certifications[market], market, 'album', a.id);
                otherVal += mv;
                if (mv > 0) otherParts.push({ country: market, label: certLabel(a.official_certifications[market]), units: mv });
            }
        }
        // Add manual World/Other if it exists
        for (const key of ['World', 'Other']) {
            if (!a.official_certifications[key]) continue;
            const kv = certUnits(a.official_certifications[key], key, 'album', a.id);
            otherVal += kv;
            if (kv > 0) otherParts.push({ country: key === 'Other' ? 'Unattributed' : key, label: certLabel(a.official_certifications[key]), units: kv });
        }
        
        cMap['Other'] = otherVal;
        otherParts.sort((x, y) => y.units - x.units);
        certTotal += otherVal;
        officialSum += otherVal;

        // Zil sesi (mastertone): ayrı ürün, ayrı kolon — ama genel toplama dahil
        let ringVal = 0;
        for (let market in (a.official_certifications || {})) {
            ringVal += ringtoneUnits(a.official_certifications[market], market, 'album', a.id);
        }
        cMap['Ringtone'] = ringVal;
        certTotal += ringVal;
        officialSum += ringVal;

        // usRaw = yuvarlanmamış güncel USA ünitesi (sadece gösterim; cMap/certTotal'a girmez)
        return { ...a, usLive: usaFinal, usRaw: usaMax, usCert: officialUSA, global: usaFinal + officialSum, certTotal, cMap, otherParts };
    }).filter(a => a.global > 0 && a.id !== "Orphan");

    // Songs
    computedData.songs = vaultData.songs.map(s => {
        const rawUsLive = calculateUSALive(s, 'song');
        let officialSum = 0;
        let certTotal = 0;
        let cMap = {};
        
        const MAIN_7 = ["USA", "UK", "Brazil", "Germany", "Australia", "Canada", "Mexico"];

        const officialUSA = certUnits((s.official_certifications || {})['USA'], 'USA', 'song', s.id);
        const usaMax = Math.max(rawUsLive, officialUSA);
        const usaFinal = quantizeRIAAUnits(usaMax);

        cMap['USA'] = usaFinal;
        certTotal += usaFinal;

        MAIN_7.filter(c => c !== 'USA').forEach(c => {
            let val = certUnits((s.official_certifications || {})[c], c, 'song', s.id);
            cMap[c] = val;
            certTotal += val;
            officialSum += val;
        });

        // Other (Aggregation)
        let otherVal = 0;
        // Other kolonunun dökümü: hangi ülkeden kaç ünite geldiği tabloda
        // açılabilsin diye satır bazında saklanıyor (bkz. renderOtherCell).
        const otherParts = [];
        for (let market in (s.official_certifications || {})) {
            if (!MAIN_7.includes(market) && market !== 'Other' && market !== 'World') {
                const mv = certUnits(s.official_certifications[market], market, 'song', s.id);
                otherVal += mv;
                if (mv > 0) otherParts.push({ country: market, label: certLabel(s.official_certifications[market]), units: mv });
            }
        }
        for (const key of ['World', 'Other']) {
            if (!s.official_certifications[key]) continue;
            const kv = certUnits(s.official_certifications[key], key, 'song', s.id);
            otherVal += kv;
            if (kv > 0) otherParts.push({ country: key === 'Other' ? 'Unattributed' : key, label: certLabel(s.official_certifications[key]), units: kv });
        }

        cMap['Other'] = otherVal;
        otherParts.sort((x, y) => y.units - x.units);
        certTotal += otherVal;
        officialSum += otherVal;

        // Zil sesi (mastertone): ayrı ürün, ayrı kolon — ama genel toplama dahil
        let ringVal = 0;
        for (let market in (s.official_certifications || {})) {
            ringVal += ringtoneUnits(s.official_certifications[market], market, 'song', s.id);
        }
        cMap['Ringtone'] = ringVal;
        certTotal += ringVal;
        officialSum += ringVal;

        // usRaw = yuvarlanmamış güncel USA ünitesi (sadece gösterim; cMap/certTotal'a girmez)
        return { ...s, usLive: usaFinal, usRaw: usaMax, usCert: officialUSA, global: usaFinal + officialSum, certTotal, cMap, otherParts };
    }).filter(s => s.global > 0);

    computeNonSingles();
}

// Kworb canlı tablosunda olup vault.json'da OLMAYAN parçalar (album cuts,
// alternatif versiyonlar, eski feature'lar). Bunlar için de RIAA eligible
// hesabı yapılır: track'in toplam AOD (audio-on-demand) stream'i × artist
// ratio × dönem bazlı US payı → audio units. Albümün sertifikaya sayılan
// YouTube video ID'lerinden toplam görüntüleme varsa (jtData.albums[id]
// .streams.youtube), track'in albüm içindeki audio payıyla orantılı bir
// video-view tahmini eklenir — calculateUSALive'ın per-song YT ID'si
// olmayan track'ler için kullandığı aynı yöntem. Pure sales 0 kabul edilir
// (vault.json'da resmi kayıt yok). Grand total'a DAHİL EDİLMEZ, sadece en
// çok stream alan ilk 10 track gösterilir.
function computeNonSingles() {
    const MIN_STREAMS = 5_000_000;
    const TOP_N = 10;
    const vaultTitlesLower = vaultData.songs.map(s => s.title.toLowerCase());
    const pre2016Eras = ["Justified", "FutureSex/LoveSounds", "The 20/20 Experience", "The 20/20 Experience – 2 of 2"];
    const post2016Orphans = ["Stay With Me", "Better Place", "The Other Side", "True Colors", "Hair Up", "Soulmate"];
    const map = typeof SONG_TO_ALBUM_MAP !== 'undefined' ? SONG_TO_ALBUM_MAP : {};

    const out = [];
    for (const k in liveStreams.tracks) {
        const streams = liveStreams.tracks[k];
        if (streams < MIN_STREAMS) continue;
        // vault'taki single'larla eşleşenler zaten getTrackSpotify tarafından
        // tüketiliyor — aynı fuzzy mantıkla ele
        if (vaultTitlesLower.some(t => k.includes(t) || t.includes(k))) continue;

        let albumId = "Orphan";
        for (const key in map) {
            if (k.includes(normalizeKworbTitle(key))) { albumId = map[key]; break; }
        }

        // Kworb feature'ları "* " önekiyle işaretler — görüntüde temizle
        const displayTitle = (liveStreams.titles[k] || k).replace(/^\*\s*/, '');
        let share = US_SHARE;
        if (pre2016Eras.includes(albumId) ||
            (albumId === "Orphan" && !post2016Orphans.some(o => k.includes(o.toLowerCase())))) {
            share = 0.27;
        }

        const usAudio = streams * ARTIST_RATIO * share;

        // YouTube views (varsa) — albümün sertifika videolarından toplam
        // görüntüleme, track'in albüm audio payıyla orantılı dağıtılır.
        let usVideo = 0;
        const albumData = jtData && jtData.albums && jtData.albums[albumId];
        const albumSpot = liveStreams.albums[albumId] || 0;
        if (albumData && albumData.streams && albumData.streams.youtube && albumSpot > 0) {
            const spotShare = streams / albumSpot;
            const ytTrackShare = albumData.streams.youtube * spotShare;
            usVideo = ytTrackShare * share;
        }

        const usLive = Math.floor((usAudio + usVideo) / 150);
        out.push({ title: displayTitle, album_id: albumId, streams, usLive });
    }
    out.sort((a, b) => b.usLive - a.usLive);
    computedData.nonSingles = out.slice(0, TOP_N);
}

function animateValue(obj, start, end, duration) {
    if (!obj || isNaN(end)) return;
    // Arka plan sekmesinde requestAnimationFrame tetiklenmiyor → odometer
    // "Loading Live Data..." yazısında donup kalıyordu. Bu aynı zamanda gece
    // çalışan sync-seo-figures job'ını da düşürebiliyor (Puppeteer bu değeri
    // okuyamayınca timeout). Görünmüyorsa direkt son değeri yaz.
    if (typeof document !== 'undefined' && document.hidden) {
        obj.innerHTML = Math.floor(end).toLocaleString('en-US');
        return;
    }
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = Math.floor(progress * (end - start) + start);
        obj.innerHTML = current.toLocaleString('en-US');
        if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
}

window.sortVault = function(type, col, forceAsc) {
    let state = sortState[type];
    if (forceAsc !== undefined) {
        state.col = col;
        state.asc = forceAsc;
    } else if (state.col === col) {
        state.asc = !state.asc;
    } else {
        state.col = col;
        state.asc = false;
    }
    
    sortVaultRows(computedData[type], state);
    renderTables();
};

function sortVaultRows(rows, { col, asc }) {
    return rows.sort((a,b) => {
        let valA, valB;
        if (col === 'title') { valA = a.title; valB = b.title; return asc ? valA.localeCompare(valB) : valB.localeCompare(valA); }
        if (col === 'album') { valA = a.album_id || ''; valB = b.album_id || ''; return asc ? valA.localeCompare(valB) : valB.localeCompare(valA); }
        if (col === 'global') { valA = a.global; valB = b.global; }
        else if (col === 'certTotal') { valA = a.certTotal; valB = b.certTotal; }
        else if (col === 'streams') { valA = a.streams || 0; valB = b.streams || 0; }
        else if (col === 'USA' || col === 'usLive') { valA = a.usLive; valB = b.usLive; }
        else if (col === 'usRaw') { valA = a.usRaw || 0; valB = b.usRaw || 0; }
        else if (col === 'usCert') { valA = a.usCert || 0; valB = b.usCert || 0; }
        else { valA = a.cMap[col] || 0; valB = b.cMap[col] || 0; }
        return asc ? valA - valB : valB - valA;
    });
}

function songTableRows(songs) {
    const single = songs.find(song => song.id === 'my_love');
    const medley = songs.find(song => song.id === 'medley_let_me_talk_to_you_my_love');
    if (!single || !medley) return [...songs];

    const versions = [single, medley];
    const official_certifications = { ...single.official_certifications };
    for (const [market, award] of Object.entries(medley.official_certifications || {})) {
        if (!award || award === 'None') continue;
        const singleAward = official_certifications[market];
        official_certifications[market] = singleAward && singleAward !== 'None'
            ? [singleAward, award]
            : award;
    }

    // Keep the individual awards available to the country totals and exports.
    const grouped = {
        ...single,
        versions,
        official_certifications,
        usLive: single.usLive + medley.usLive,
        usRaw: single.usRaw + medley.usRaw,
        usCert: single.usCert + medley.usCert,
        global: single.global + medley.global,
        certTotal: single.certTotal + medley.certTotal,
        cMap: Object.fromEntries(COUNTRIES.map(market => [market, single.cMap[market] + medley.cMap[market]])),
        otherParts: [...single.otherParts, ...medley.otherParts].sort((a, b) => b.units - a.units)
    };
    return songs.filter(song => song !== medley).map(song => song === single ? grouped : song);
}

function songTitleHTML(song) {
    const titleClass = 'font-bold text-[15px] text-white title-text';
    if (!song.versions) return `<div class="${titleClass}">${song.title}</div>`;

    return `<details class="song-versions">
        <summary class="${titleClass}">${song.title}</summary>
        <div class="song-versions-label">🇺🇸 USA (Certified)</div>
        <ul>${song.versions.map((version, index) => `<li>
            <span>${version.title}${index === 0 ? ' (Single)' : ''}</span>
            ${usCertBadgeHTML(version.official_certifications?.USA)}
        </li>`).join('')}</ul>
    </details>`;
}

function renderNonSingles() {
    const tbody = document.getElementById('nonsingles-tbody');
    if (!tbody) return;
    const countEl = document.getElementById('nonsingles-count');
    const arr = computedData.nonSingles;
    if (countEl) countEl.textContent = `${arr.length} tracks`;

    if (!arr.length) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:#555;padding:24px;">Live stream data unavailable — non-single eligibility needs the Kworb feed.</td></tr>';
        return;
    }

    tbody.innerHTML = arr.map(t => {
        const elig = getRiaalEligibility(t.usLive);
        // Sonraki eşik: Gold 500k → Platinum 1M → Nx Platinum (1M adım)
        const next = t.usLive < 500000 ? 500000
                   : t.usLive < 1000000 ? 1000000
                   : (Math.floor(t.usLive / 1000000) + 1) * 1000000;
        const nextLabel = next === 500000 ? 'Gold'
                        : next === 1000000 ? 'Platinum'
                        : `${next / 1000000}x Platinum`;
        const pct = Math.min(100, Math.round(t.usLive / next * 100));
        const color = ALBUM_COLORS[t.album_id] || '#bdc3c7';

        return `
            <tr>
                <td>
                    <div class="title-inner">
                        <div class="font-bold text-[14px] text-white title-text">${t.title}</div>
                        <div class="text-[10px] uppercase tracking-widest title-text" style="color:${color}99">${t.album_id}</div>
                    </div>
                </td>
                <td class="text-right" style="font-variant-numeric:tabular-nums;color:rgba(255,255,255,0.6);">${t.streams.toLocaleString()}</td>
                <td class="col-total text-right">${t.usLive.toLocaleString()}</td>
                <td class="text-center">${getBadgeHTML(elig.label, false, elig.isDiamond, elig.platCount)}</td>
                <td style="min-width:130px;">
                    <div style="display:flex;justify-content:space-between;font-size:0.62rem;color:#666;margin-bottom:3px;font-family:'Space Grotesk',sans-serif;">
                        <span>${pct}%</span><span>→ ${nextLabel}</span>
                    </div>
                    <div style="height:4px;border-radius:2px;background:rgba(255,255,255,0.08);overflow:hidden;">
                        <div style="height:100%;width:${pct}%;background:${color};border-radius:2px;"></div>
                    </div>
                </td>
            </tr>`;
    }).join('');
}

// "USA (Current)" hücresi — canlı stream + pure sales'ten hesaplanan, RIAA'nın 1M'e
// yuvarlamasına TABİ OLMAYAN güncel ünite. Yalnızca bilgi amaçlı: cMap'e, certTotal'a,
// ülke özetine veya grand total'a girmez.
function usRawCell(item) {
    const raw = item.usRaw || 0;
    if (!raw) return `<td class="col-us-raw text-center">—</td>`;
    const surplus = raw - (item.usLive || 0);
    const sub = surplus > 0
        ? `<div class="col-us-raw-sub">+${surplus.toLocaleString()} not yet counted</div>`
        : '';
    const share = item.us_share?.basis === 'model_assumption' ? resolveUSShare(item, true) : null;
    const shareNote = share === null ? '' : `<div class="col-us-raw-sub">${share.toLocaleString('en-US', { style: 'percent', maximumFractionDigits: 2 })} assumed U.S. share</div>`;
    return `<td class="col-us-raw text-center" title="Live estimate (streams + pure sales), before RIAA rounds down to the full million. Not included in certified totals.">
        ${raw.toLocaleString()}${sub}${shareNote}
    </td>`;
}

function reportedAlbumSalesRows(albums) {
    return albums.flatMap(album => Object.entries(album.reported_album_sales || {}).map(([market, record]) => {
        const certified = certUnits(album.official_certifications?.[market], market, 'album', album.id);
        // Sales and award thresholds can describe the same copies. Count only the excess.
        return { album: album.title, market, ...record, additionalUnits: Math.max(0, record.units - certified) };
    }));
}

function renderReportedAlbumSales(rows) {
    const tableBody = document.getElementById('reported-album-sales-tbody');
    if (!tableBody) return;
    tableBody.replaceChildren();
    for (const record of rows) {
        const row = tableBody.insertRow();
        const heading = document.createElement('th');
        heading.scope = 'row';
        heading.textContent = record.album;
        row.append(heading);
        for (const value of [record.market, record.units.toLocaleString(), record.measure, record.period, record.additionalUnits.toLocaleString()]) {
            row.insertCell().textContent = value;
        }
        const source = document.createElement('a');
        source.className = 'text-accent underline';
        source.href = record.source;
        source.textContent = record.source_label;
        row.insertCell().append(source);
    }
}

function comparisonMarketTotals(items, itemType, totals = new Map()) {
    const labels = { USA: 'United States', UK: 'United Kingdom', Other: 'Unattributed', Others: 'Unattributed', World: 'Unattributed' };
    for (const item of items) {
        for (const [country, award] of Object.entries(item.official_certifications || {})) {
            const units = certUnits(award, country, itemType, item.id);
            if (units <= 0) continue;
            const market = labels[country] || country;
            totals.set(market, (totals.get(market) || 0) + units);
        }
    }
    return totals;
}

function renderArtistComparison() {
    const comparison = document.getElementById('artist-comparison');
    if (!comparison) return;
    const jtItems = [...computedData.albums, ...computedData.songs];
    const jtUS = jtItems.reduce((total, item) => total + item.usLive, 0);
    const jtUSAwards = jtItems.reduce((total, item) => total + item.usCert, 0);
    const jtRingtones = jtItems.reduce((total, item) => total + (item.cMap.Ringtone || 0), 0);
    const jtWorld = certifiedAwardsOnly(computedData.albums, 'album') +
        certifiedAwardsOnly(computedData.songs, 'song') - jtRingtones;

    const jtMarkets = comparisonMarketTotals(computedData.songs, 'song',
        comparisonMarketTotals(computedData.albums, 'album'));
    const nsyncMarkets = new Map();
    for (const [market, , , units] of nsyncAwards || []) {
        nsyncMarkets.set(market, (nsyncMarkets.get(market) || 0) + units);
    }
    const jtUnattributed = jtMarkets.get('Unattributed') || 0;
    const jtOutsideUS = jtWorld - jtUSAwards - jtUnattributed;
    const nsyncUS = nsyncAwards ? (nsyncMarkets.get('United States') || 0) : null;
    const nsyncWorld = nsyncAwards?.reduce((total, [, , , units]) => total + units, 0);
    comparison.querySelector('#comparison-jt-eligible').textContent =
        Object.keys(liveStreams.tracks).length ? jtUS.toLocaleString() : 'Live feed unavailable';
    comparison.querySelector('#comparison-jt-us-awarded').textContent = jtUSAwards.toLocaleString();
    comparison.querySelector('#comparison-jt-outside-us').textContent = jtOutsideUS.toLocaleString();
    comparison.querySelector('#comparison-jt-world-awarded').textContent = jtWorld.toLocaleString();
    comparison.querySelector('#comparison-nsync-us-eligible-row').textContent = nsyncUS?.toLocaleString() ?? 'Unavailable';
    comparison.querySelector('#comparison-nsync-us-awarded').textContent = nsyncUS?.toLocaleString() ?? 'Unavailable';
    comparison.querySelector('#comparison-nsync-outside-us').textContent =
        nsyncAwards ? (nsyncWorld - nsyncUS).toLocaleString() : 'Unavailable';
    comparison.querySelector('#comparison-nsync-world-awarded').textContent = nsyncWorld?.toLocaleString() ?? 'Unavailable';

    const tableBody = comparison.querySelector('#comparison-markets-tbody');
    tableBody.replaceChildren();
    const markets = new Set([...jtMarkets.keys(), ...nsyncMarkets.keys()]);
    markets.delete('United States');
    markets.delete('Unattributed');
    const sortedMarkets = [...markets].sort((a, b) => a.localeCompare(b, 'en'));
    for (const market of ['United States', ...sortedMarkets]) {
        const row = tableBody.insertRow();
        const heading = document.createElement('th');
        heading.scope = 'row';
        heading.textContent = market;
        row.append(heading);
        const jtCell = row.insertCell();
        jtCell.className = 'text-right';
        jtCell.textContent = jtMarkets.get(market)?.toLocaleString() ?? '—';
        const nsyncCell = row.insertCell();
        nsyncCell.className = 'text-right';
        nsyncCell.textContent = nsyncAwards ? (nsyncMarkets.get(market)?.toLocaleString() ?? '—') : 'Unavailable';
    }
    comparison.querySelector('#comparison-unattributed').textContent = jtUnattributed
        ? `JT’s worldwide figure includes ${jtUnattributed.toLocaleString()} units without a country breakdown. The country table and the outside-US comparison cover named markets.`
        : '';
}

function renderTables() {
    let grandTotal = 0;
    
    // Helper: build footer row with per-country totals
    function buildFooterRow(dataArr, label) {
        let totalCert = 0, totalGlobal = 0, totalRaw = 0, totalUsCert = 0;
        let countryTotals = {};
        COUNTRIES.forEach(c => countryTotals[c] = 0);

        dataArr.forEach(item => {
            totalCert += item.certTotal || 0;
            totalGlobal += item.global || 0;
            totalRaw += item.usRaw || 0;
            totalUsCert += item.usCert || 0;
            COUNTRIES.forEach(c => { countryTotals[c] += item.cMap[c] || 0; });
        });

        // USA gets special treatment (wider cell for official + live)
        let usaCell = `<td class="text-center" style="font-weight:700;color:var(--accent-color);border-top:1px solid rgba(255,255,255,0.1);">${countryTotals.USA ? countryTotals.USA.toLocaleString() : '—'}</td>`;
        // RIAA'nın gerçekten verdiği ödüllerin ünitesi — bilgi amaçlı; certTotal USA için
        // max(eligible, certified) kullandığından bu kolon toplamlara ayrıca eklenmez.
        usaCell += `<td class="text-center" style="font-weight:700;color:var(--accent-color);border-top:1px solid rgba(255,255,255,0.1);">${totalUsCert ? totalUsCert.toLocaleString() : '—'}</td>`;
        // Güncel (yuvarlanmamış) USA ünitesi — sadece bilgi amaçlı, toplamlara girmez
        usaCell += `<td class="col-us-raw text-center" style="border-top:1px solid rgba(255,255,255,0.1);font-weight:700;">${totalRaw ? totalRaw.toLocaleString() : '—'}</td>`;
        let otherCells = COUNTRIES.filter(c => c !== 'USA').map(c => {
            let val = countryTotals[c];
            return `<td class="text-center" style="font-weight:700;color:var(--accent-color);border-top:1px solid rgba(255,255,255,0.1);">${val ? val.toLocaleString() : '—'}</td>`;
        }).join('');
        
        return `<tr style="background:rgba(255,255,255,0.03);">
            <td style="font-weight:900;text-transform:uppercase;letter-spacing:0.1em;color:var(--accent-color);padding:16px;border-top:1px solid rgba(255,255,255,0.1);">${label}</td>
            <td class="col-total text-right" style="border-top:1px solid rgba(255,255,255,0.1);">${totalCert ? totalCert.toLocaleString() : '—'}</td>
            ${usaCell}${otherCells}
        </tr>`;
    }
    
    // Albums
    const albumTbody = document.getElementById('albums-tbody');
    albumTbody.innerHTML = '';
    computedData.albums.forEach(a => {
        grandTotal += a.global;
        let usLiveObj = getRiaalEligibility(a.usLive);
        let cover = ALBUM_COVERS[a.id];
        let thumb = cover ? `<img src="${cover}" class="w-10 h-10 object-cover rounded shadow-md mr-4 shrink-0 border border-white/10">` 
                          : `<div class="w-10 h-10 rounded shadow-md mr-4 shrink-0" style="background:repeating-radial-gradient(#050505 0,#050505 2px,#111 3px,#111 4px);"></div>`;

        let tr = `
            <tr>
                <td>
                    <div class="flex items-center">
                        ${thumb}
                        <div class="title-inner">
                            <div class="font-playfair font-bold text-lg text-white title-text">${a.title}</div>
                        </div>
                    </div>
                </td>
                <td class="col-total text-right">${a.certTotal ? a.certTotal.toLocaleString() : '—'}</td>
                <td class="text-center">
                    ${getBadgeHTML(usLiveObj.label, false, usLiveObj.isDiamond, usLiveObj.platCount)}
                </td>
                <td class="text-center">${usCertBadgeHTML(a.official_certifications?.USA)}</td>
                ${usRawCell(a)}
                <td class="text-center">${getBadgeHTML(a.official_certifications?.UK)}</td>
                <td class="text-center">${getBadgeHTML(a.official_certifications?.Brazil)}</td>
                <td class="text-center">${getBadgeHTML(a.official_certifications?.Germany)}</td>
                <td class="text-center">${getBadgeHTML(a.official_certifications?.Australia)}</td>
                <td class="text-center">${getBadgeHTML(a.official_certifications?.Canada)}</td>
                <td class="text-center">${getBadgeHTML(a.official_certifications?.Mexico)}</td>
                ${otherCell(a, 'album')}
                <td class="text-center" style="font-weight:700;color:var(--accent-color)">${a.cMap.Ringtone > 0 ? a.cMap.Ringtone.toLocaleString() : '—'}</td>
            </tr>
        `;
        albumTbody.innerHTML += tr;
    });
    albumTbody.innerHTML += buildFooterRow(computedData.albums, 'Albums Total');

    // Songs
    const songsTbody = document.getElementById('songs-tbody');
    const songRows = sortVaultRows(songTableRows(computedData.songs), sortState.songs).map(s => {
        grandTotal += s.global;
        const usLiveObj = getRiaalEligibility(s.usLive);
        const eligibleBadge = s.versions
            ? getBadgeHTML(s.versions.map(version => getRiaalEligibility(version.usLive).label).filter(label => label !== 'None'))
            : getBadgeHTML(usLiveObj.label, false, usLiveObj.isDiamond, usLiveObj.platCount);
        let color = ALBUM_COLORS[s.album_id] || "#bdc3c7";
        
        return `
            <tr>
                <td>
                    <div class="title-inner">
                        ${songTitleHTML(s)}
                        <div class="text-[10px] uppercase tracking-widest title-text" style="color: ${color}99">${s.album_id}</div>
                    </div>
                </td>
                <td class="col-total text-right">${s.certTotal ? s.certTotal.toLocaleString() : '—'}</td>
                <td class="text-center">
                    ${eligibleBadge}
                </td>
                <td class="text-center">${usCertBadgeHTML(s.official_certifications?.USA)}</td>
                ${usRawCell(s)}
                <td class="text-center">${getBadgeHTML(s.official_certifications?.UK)}</td>
                <td class="text-center">${getBadgeHTML(s.official_certifications?.Brazil)}</td>
                <td class="text-center">${getBadgeHTML(s.official_certifications?.Germany)}</td>
                <td class="text-center">${getBadgeHTML(s.official_certifications?.Australia)}</td>
                <td class="text-center">${getBadgeHTML(s.official_certifications?.Canada)}</td>
                <td class="text-center">${getBadgeHTML(s.official_certifications?.Mexico)}</td>
                ${otherCell(s, 'song')}
                <td class="text-center" style="font-weight:700;color:var(--accent-color)">${s.cMap.Ringtone > 0 ? s.cMap.Ringtone.toLocaleString() : '—'}</td>
            </tr>
        `;
    });
    songsTbody.innerHTML = songRows.join('') + buildFooterRow(computedData.songs, 'Singles Total');

    renderNonSingles();
    const reportedAlbumSales = reportedAlbumSalesRows(computedData.albums);
    const reportedAlbumUnits = reportedAlbumSales.reduce((sum, record) => sum + record.additionalUnits, 0);
    renderReportedAlbumSales(reportedAlbumSales);

    // Alt bilgi şeridi: ABD dışı sertifikalı ünite
    const exUsEl = document.getElementById('ex-us-total');
    if (exUsEl) {
        exUsEl.textContent = (outsideUS(computedData.albums, 'album') +
                              outsideUS(computedData.songs, 'song')).toLocaleString();
    }

    const awardsEl = document.getElementById('cert-awards-total');
    if (awardsEl) {
        awardsEl.textContent = (certifiedAwardsOnly(computedData.albums, 'album') +
                                certifiedAwardsOnly(computedData.songs, 'song')).toLocaleString();
    }

    // Country Summary Table
    const summaryTbody = document.getElementById('country-summary-tbody');
    if (summaryTbody) {
        let albumCountry = {}, songCountry = {};
        COUNTRIES.forEach(c => { albumCountry[c] = 0; songCountry[c] = 0; });
        computedData.albums.forEach(a => COUNTRIES.forEach(c => albumCountry[c] += a.cMap[c] || 0));
        computedData.songs.forEach(s => COUNTRIES.forEach(c => songCountry[c] += s.cMap[c] || 0));
        
        const COUNTRY_LABELS = { 
            "USA": "🇺🇸 United States", "UK": "🇬🇧 United Kingdom", "Brazil": "🇧🇷 Brazil", 
            "Germany": "🇩🇪 Germany", "Australia": "🇦🇺 Australia", "Canada": "🇨🇦 Canada", 
            "Mexico": "🇲🇽 Mexico", "Other": "🌍 Other Markets", "Ringtone": "📱 Ringtone"
        };
        let grandAlbums = 0, grandSingles = 0;
        
        // RIAA'nın gerçekten verdiği ödüller — yalnızca bilgi satırı. Grand Total
        // USA için eligible'ı (max(live, cert)) kullanıyor; bu satır ona eklenmez.
        const usCertAlbums = computedData.albums.reduce((n, a) => n + (a.usCert || 0), 0);
        const usCertSingles = computedData.songs.reduce((n, s) => n + (s.usCert || 0), 0);
        const usCertTotal = usCertAlbums + usCertSingles;

        summaryTbody.innerHTML = COUNTRIES.map(c => {
            let a = albumCountry[c], s = songCountry[c], t = a + s;
            grandAlbums += a; grandSingles += s;
            const label = c === 'USA' ? '🇺🇸 United States (Eligible)' : (COUNTRY_LABELS[c] || c);
            let row = `<tr>
                <td class="font-bold">${label}</td>
                <td class="text-center">${a ? a.toLocaleString() : '—'}</td>
                <td class="text-center">${s ? s.toLocaleString() : '—'}</td>
                <td class="text-right font-bold" style="color:var(--accent-color)">${t ? t.toLocaleString() : '—'}</td>
            </tr>`;
            if (c === 'USA') {
                row += `<tr title="Awards RIAA has actually granted — shown for reference, not added to the Grand Total (which uses the eligible figure).">
                <td class="font-bold">🇺🇸 United States (Certified)</td>
                <td class="text-center">${usCertAlbums ? usCertAlbums.toLocaleString() : '—'}</td>
                <td class="text-center">${usCertSingles ? usCertSingles.toLocaleString() : '—'}</td>
                <td class="text-right font-bold" style="color:rgba(255,255,255,0.6)">${usCertTotal ? usCertTotal.toLocaleString() : '—'}</td>
            </tr>`;
            }
            return row;
        }).join('');
        
        if (reportedAlbumUnits > 0) {
            summaryTbody.innerHTML += `<tr>
                <td class="font-bold">Reported album sales &amp; shipments above awards</td>
                <td class="text-center">${reportedAlbumUnits.toLocaleString()}</td>
                <td class="text-center">—</td>
                <td class="text-right font-bold">${reportedAlbumUnits.toLocaleString()}</td>
            </tr>`;
            grandAlbums += reportedAlbumUnits;
        }

        // Grand total row
        summaryTbody.innerHTML += `<tr style="background:rgba(255,255,255,0.03);border-top:1px solid rgba(255,255,255,0.1);">
            <td style="font-weight:900;text-transform:uppercase;letter-spacing:0.1em;color:var(--accent-color);padding:16px;">Grand Total</td>
            <td class="text-center" style="font-weight:700;color:var(--accent-color)">${grandAlbums.toLocaleString()}</td>
            <td class="text-center" style="font-weight:700;color:var(--accent-color)">${grandSingles.toLocaleString()}</td>
            <td class="text-right" style="font-weight:900;color:var(--accent-color);font-size:1.1em">${(grandAlbums + grandSingles).toLocaleString()}</td>
        </tr>`;
    }

    const odometer = document.getElementById('grand-total-odometer');
    let currentVal = parseInt(odometer.innerText.replace(/,/g, '')) || 0;
    animateValue(odometer, currentVal, grandTotal, 1000);
    const trackedTotal = document.getElementById('tracked-unit-total');
    if (trackedTotal) trackedTotal.textContent = (grandTotal + reportedAlbumUnits).toLocaleString();

    renderArtistComparison();
    renderEraSummary();
}

function renderEraSummary() {
    const container = document.getElementById('era-summary-grid');
    if (!container) return;

    const ERA_ORDER = [
        { id: "Justified",                                  label: "Justified" },
        { id: "FutureSex/LoveSounds",                       label: "FutureSex/LoveSounds" },
        { id: "The 20/20 Experience",                       label: "The 20/20 Experience (Complete Experience)", merged: "The 20/20 Experience – 2 of 2" },
        { id: "Man of the Woods",                           label: "Man of the Woods" },
        { id: "Everything I Thought It Was",                label: "Everything I Thought It Was" }
    ];

    container.innerHTML = ERA_ORDER.map(era => {
        const eraId   = era.id;
        const eraLabel = era.label;

        const albumIds = era.merged ? [eraId, era.merged] : [eraId];

        // All album cert units (summed if merged)
        const albumUnits = albumIds.reduce((sum, aid) => {
            const a = computedData.albums.find(x => x.id === aid);
            return sum + (a ? (a.certTotal || 0) : 0);
        }, 0);

        // All singles for this era (both album_ids if merged)
        const eraSongs = computedData.songs.filter(s => albumIds.includes(s.album_id));

        const singlesUnits = eraSongs.reduce((sum, s) => sum + (s.certTotal || 0), 0);
        const totalUnits   = albumUnits + singlesUnits;
        const singlesCount = eraSongs.length;

        const color = ALBUM_COLORS[eraId] || '#d4a853';
        const cover = ALBUM_COVERS[eraId];
        const albumPct   = totalUnits > 0 ? Math.round(albumUnits / totalUnits * 100) : 0;
        const singlesPct = 100 - albumPct;

        const thumb = cover
            ? `<img src="${cover}" style="width:44px;height:44px;object-fit:cover;border-radius:6px;flex-shrink:0;">`
            : `<div style="width:44px;height:44px;border-radius:6px;background:rgba(255,255,255,0.05);flex-shrink:0;"></div>`;

        return `
        <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-top:3px solid ${color};border-radius:12px;padding:20px;">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
                ${thumb}
                <div>
                    <div style="font-family:'Playfair Display',serif;font-weight:700;color:#fff;font-size:0.95rem;line-height:1.2;">${eraLabel}</div>
                    <div style="font-size:0.68rem;color:#555;text-transform:uppercase;letter-spacing:0.08em;margin-top:2px;">${singlesCount} single${singlesCount !== 1 ? 's' : ''} tracked</div>
                </div>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;">
                <div>
                    <div style="font-size:0.68rem;color:#666;text-transform:uppercase;letter-spacing:0.08em;">Album</div>
                    <div style="font-size:1rem;font-weight:700;color:#fff;font-family:'Space Grotesk',sans-serif;margin-top:2px;">${albumUnits ? albumUnits.toLocaleString() : '—'}</div>
                </div>
                <div>
                    <div style="font-size:0.68rem;color:#666;text-transform:uppercase;letter-spacing:0.08em;">Singles</div>
                    <div style="font-size:1rem;font-weight:700;color:#fff;font-family:'Space Grotesk',sans-serif;margin-top:2px;">${singlesUnits ? singlesUnits.toLocaleString() : '—'}</div>
                </div>
            </div>
            <div style="border-top:1px solid rgba(255,255,255,0.06);padding-top:12px;margin-bottom:10px;">
                <div style="font-size:0.68rem;color:#666;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:4px;">Era Total</div>
                <div class="era-total" style="font-size:1.5rem;font-weight:900;color:${color};font-family:'Space Grotesk',sans-serif;">${totalUnits ? totalUnits.toLocaleString() : '—'}</div>
            </div>
            <div style="height:5px;border-radius:3px;background:rgba(255,255,255,0.07);overflow:hidden;display:flex;">
                <div style="height:100%;width:${albumPct}%;background:${color};"></div>
                <div style="height:100%;width:${singlesPct}%;background:rgba(255,255,255,0.18);"></div>
            </div>
            <div style="display:flex;justify-content:space-between;margin-top:5px;font-size:0.63rem;color:#555;font-family:'Space Grotesk',sans-serif;">
                <span>Album ${albumPct}%</span>
                <span>Singles ${singlesPct}%</span>
            </div>
        </div>`;
    }).join('');
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', async () => {
    // Only fetch and render ONCE we have all the data. (Promise.all)
    const odometer = document.getElementById('grand-total-odometer');
    odometer.innerHTML = '<span class="text-2xl animate-pulse">Loading Live Data...</span>';
    
    await Promise.all([fetchVaultData(), fetchLiveStreams(), fetchNSYNCAwards()]);
    
    if (YOUTUBE_API_KEY && jtData) {
        // Fetch album-level YouTube views — SADECE sertifikaya sayılan videolar.
        // (Total YouTube gösterimi script.js/streams.js'te tam listeyle hesaplanır.)
        await Promise.all(Object.keys(jtData.albums).map(async id => {
            const ids = filterCertVideoIds(jtData.albums[id].streams.youtubeVideoIds);
            if (ids.length > 0) {
                const live = await fetchRealYouTubeViews(ids);
                if (live > 0) jtData.albums[id].streams.youtube = live;
            }
        }));
        // Albüm SEA'sı için albüm bazlı liste: iki 20/20 cildi data.json'da tek kayıt,
        // her cilt kendi videolarını alsın. API düşerse yazılmaz, eski değer kalır.
        await Promise.all(vaultData.albums.map(async a => {
            const ids = albumCertVideoIds(a.id);
            if (ids.length > 0) {
                const live = await fetchRealYouTubeViews(ids);
                if (live > 0) VAULT_ALBUM_YT[a.id] = live;
            }
        }));
        // Fetch per-song YouTube views (e.g. orphan tracks with individual video IDs)
        await Promise.all(vaultData.songs.map(async song => {
            const rawIds = (song.streams && song.streams.youtubeVideoIds) || song.youtubeVideoIds;
            const ids = [...new Set([...filterCertVideoIds(rawIds), ...certExtraYoutubeIds(song)])];
            if (ids.length > 0) {
                const live = await fetchRealYouTubeViews(ids);
                if (live > 0) liveStreams.songs[song.id] = live;
            }
        }));
    }
    
    computeAllData();
    
    // Default sort: en çoktan en aza
    sortVault('albums', 'global', false);
    sortVault('songs', 'global', false);
    
    document.addEventListener('eraChanged', (_e) => {
        if (typeof window.currentEra !== 'undefined' && ALBUM_COLORS[window.currentEra]) {
            document.documentElement.style.setProperty('--accent-color', ALBUM_COLORS[window.currentEra]);
        }
    });

    if (typeof window.currentEra !== 'undefined' && ALBUM_COLORS[window.currentEra]) {
        document.documentElement.style.setProperty('--accent-color', ALBUM_COLORS[window.currentEra]);
    }
});

// ── 8. FULL REPORT — her eser × her pazar ──
// Vault tablosu 7 ülke + "Other" gösteriyor. Buradaki rapor kayıtta ne varsa
// hepsini açar: matris görünümü + iki CSV (matris ve ödül bazlı döküm).

// Ülke bayrakları. Vault tablosunun başlıklarıyla aynı görsel dil; rapor ve
// "Other" dökümü de aynı bayrakları kullanıyor.
const COUNTRY_FLAGS = {
    "USA": "\u{1F1FA}\u{1F1F8}", "UK": "\u{1F1EC}\u{1F1E7}", "Brazil": "\u{1F1E7}\u{1F1F7}",
    "Germany": "\u{1F1E9}\u{1F1EA}", "Australia": "\u{1F1E6}\u{1F1FA}", "Canada": "\u{1F1E8}\u{1F1E6}",
    "Mexico": "\u{1F1F2}\u{1F1FD}", "New Zealand": "\u{1F1F3}\u{1F1FF}", "Denmark": "\u{1F1E9}\u{1F1F0}",
    "France": "\u{1F1EB}\u{1F1F7}", "Italy": "\u{1F1EE}\u{1F1F9}", "Sweden": "\u{1F1F8}\u{1F1EA}",
    "Spain": "\u{1F1EA}\u{1F1F8}", "Poland": "\u{1F1F5}\u{1F1F1}", "Belgium": "\u{1F1E7}\u{1F1EA}",
    "Switzerland": "\u{1F1E8}\u{1F1ED}", "Japan": "\u{1F1EF}\u{1F1F5}", "Russia": "\u{1F1F7}\u{1F1FA}",
    "Netherlands": "\u{1F1F3}\u{1F1F1}", "Ireland": "\u{1F1EE}\u{1F1EA}", "Austria": "\u{1F1E6}\u{1F1F9}",
    "Norway": "\u{1F1F3}\u{1F1F4}", "Portugal": "\u{1F1F5}\u{1F1F9}", "South Africa": "\u{1F1FF}\u{1F1E6}",
    "Argentina": "\u{1F1E6}\u{1F1F7}", "Finland": "\u{1F1EB}\u{1F1EE}", "Hungary": "\u{1F1ED}\u{1F1FA}",
    "Korea": "\u{1F1F0}\u{1F1F7}", "South Korea": "\u{1F1F0}\u{1F1F7}",
    "World": "\u{1F310}", "Unattributed": "\u{1F30D}", "Other": "\u{1F30D}", "Others": "\u{1F30D}",
    "Ringtone": "\u{1F4F1}"
};

function flagFor(country) {
    return COUNTRY_FLAGS[country] || '\u{1F3F3}\uFE0F';
}

// Bir ülke değerini ham ödül nesnelerine ayırır (string / obje / dizi).
function reportAwards(value) {
    if (!value || value === 'None') return [];
    if (typeof value === 'string') return [{ level: value }];
    if (Array.isArray(value)) return value.flatMap(reportAwards);
    if (typeof value === 'object') return [value];
    return [];
}

// Albümlerde Title zaten albümün adı; Era kolonunu tekrar etmesin diye boş
// bırakıyoruz — Type kolonu ikisini ayırmaya yetiyor.
function reportEra(item) {
    return item.album_id || '';
}

function reportItems() {
    return [
        ...computedData.albums.map(i => ({ ...i, kind: 'Album' })),
        ...computedData.songs.map(i => ({ ...i, kind: 'Single' })),
        ...computedData.nonSingles.map(i => ({ ...i, kind: 'Album track' }))
    ];
}

// Bir ülke değerindeki ödül seviyelerini metin olarak verir ("5x Platinum").
function awardLevels(value, country, type, id, wantRingtone) {
    return resolveCert(value, country, type, id)
        .filter(a => SALES_METRICS.has(a.metric) &&
                     (a.format === 'ringtone') === !!wantRingtone && a.level)
        .map(a => a.level)
        .join(' + ');
}

// "5x Platinum" → "5×P", "Gold" → "G", "Platinum + Gold" → "P+G".
// Ham ünite yazan satırlarda ("10000 units") seviye yoktur, boş döner.
const LEVEL_ABBR = { silver: 'S', gold: 'G', platinum: 'P', diamond: 'D' };
const LEVEL_RANK = { S: 1, G: 2, P: 3, D: 4 };

function abbrevLevel(level) {
    if (!level) return '';
    return (level.split('+').map(part => {
        const m = part.trim().match(/^(?:(\d+)\s*x\s*)?(silver|gold|platinum|diamond)$/i);
        if (!m) return '';
        const n = m[1] && Number(m[1]) > 1 ? m[1] + '\u00D7' : '';
        return n + LEVEL_ABBR[m[2].toLowerCase()];
    }).filter(Boolean)).join('+');
}

// Rozetin rengi en yüksek seviyeye göre.
function levelClass(abbr) {
    let best = '';
    (abbr.match(/[SGPD]/g) || []).forEach(c => {
        if (!best || LEVEL_RANK[c] > LEVEL_RANK[best]) best = c;
    });
    return best ? 'lvl-' + best.toLowerCase() : '';
}

// Her eser için pazar → sayılan ünite (satış metrikleri; zil sesi ayrı).
function reportRow(item) {
    const type = item.kind === 'Album' ? 'album' : 'song';
    const markets = {};
    const levels = {};
    let ringtone = 0;
    let ringtoneLevel = '';
    for (const country in (item.official_certifications || {})) {
        const val = item.official_certifications[country];
        const sales = certUnits(val, country, type, item.id);
        const ring = ringtoneUnits(val, country, type, item.id);
        // "Other" ve "Others" aynı şeyi ifade ediyor: belirli bir ülkeye
        // atanmamış birikmiş üniteler. Matriste tek kolonda birleşiyorlar;
        // ham anahtar detaylı CSV'de olduğu gibi kalır.
        const key = (country === 'Other' || country === 'Others') ? 'Unattributed' : country;
        if (sales > 0) {
            markets[key] = (markets[key] || 0) + sales;
            const lv = awardLevels(val, country, type, item.id, false);
            if (lv) levels[key] = levels[key] ? levels[key] + ' + ' + lv : lv;
        }
        ringtone += ring;
        if (ring > 0) {
            const rl = awardLevels(val, country, type, item.id, true);
            if (rl) ringtoneLevel = ringtoneLevel ? ringtoneLevel + ' + ' + rl : rl;
        }
    }
    // USA kolonu sitedeki ile aynı olmalı: saklı sertifika değil, canlı
    // stream'lerle güncel *uygun (eligible)* ünite. Aksi halde raporun toplamı
    // vault tablosunun toplamını tutmaz. Saklı ödül detaylı CSV'de duruyor.
    if (item.cMap && typeof item.cMap.USA === 'number') {
        markets['USA'] = item.cMap.USA;
        // Seviye de bu rakamla uyumlu olmalı: saklı RIAA ödülü değil, canlı
        // rakamın karşılık geldiği eligible seviye.
        const el = getRiaalEligibility(item.cMap.USA);
        levels['USA'] = el.label === 'None' ? '' : el.label;
    }
    if (!markets['USA']) delete markets['USA'];
    return { item, markets, levels, ringtone, ringtoneLevel };
}

function buildMatrix() {
    const rows = reportItems().map(reportRow).filter(r => Object.keys(r.markets).length || r.ringtone);
    const totals = {};
    rows.forEach(r => {
        for (const c in r.markets) totals[c] = (totals[c] || 0) + r.markets[c];
    });
    // Kolon sırası: USA önce, sonra ünitesi en büyük pazar
    const markets = Object.keys(totals).sort((a, b) => {
        if (a === 'USA') return -1;
        if (b === 'USA') return 1;
        return totals[b] - totals[a];
    });
    const ringtoneTotal = rows.reduce((a, r) => a + r.ringtone, 0);
    return { rows, markets, totals, ringtoneTotal };
}

function buildLongRows() {
    const out = [];
    reportItems().forEach(item => {
        const type = item.kind === 'Album' ? 'album' : 'song';
        // Ülkeler JSON'daki yazım sırasına göre değil, ünite büyüklüğüne göre
        // dizilsin — dosya elle okunabilir olsun diye.
        const countries = Object.keys(item.official_certifications || {}).sort((a, b) =>
            certUnits(item.official_certifications[b], b, type, item.id) +
            ringtoneUnits(item.official_certifications[b], b, type, item.id) -
            certUnits(item.official_certifications[a], a, type, item.id) -
            ringtoneUnits(item.official_certifications[a], a, type, item.id));
        for (const country of countries) {
            reportAwards(item.official_certifications[country]).forEach(aw => {
                const r = resolveCert(aw, country, type, item.id)[0];
                if (!r) return;
                const counted = SALES_METRICS.has(r.metric) ? r.units : 0;
                out.push({
                    type: item.kind,
                    title: item.title,
                    era: reportEra(item),
                    country,
                    level: r.level || '',
                    units: r.units || 0,
                    counted_units: counted,
                    metric: r.metric || '',
                    format: aw.format || (item.kind === 'Album' ? 'album' : 'single'),
                    certified_at: aw.certified_at || (item.certification_dates || {})[country] || '',
                    threshold_basis: aw.threshold_basis || '',
                    award_source: aw.award_source || '',
                    official_reported_value: aw.official_reported_value ?? ''
                });
            });
        }
    });
    return out;
}

function toCSV(headers, rows) {
    const esc = v => {
        const s = v === null || v === undefined ? '' : String(v);
        return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    };
    const lines = [headers.map(esc).join(',')];
    rows.forEach(r => lines.push(r.map(esc).join(',')));
    // BOM: Excel dosyayı UTF-8 okusun (bayrak emojileri ve Türkçe için şart).
    // "sep=,": Türkçe Windows/Mac Excel varsayılan ayırıcı olarak ; bekler ve
    // bu satır olmadan her şeyi tek kolona sıkıştırır.
    return '﻿' + 'sep=,\r\n' + lines.join('\r\n');
}

function saveCSV(filename, csv) {
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadReport(kind) {
    const stamp = new Date().toISOString().slice(0, 10);
    if (kind === 'matrix') {
        const { rows, markets, totals, ringtoneTotal } = buildMatrix();
        const headers = ['Type', 'Title', 'Era',
            ...markets.map(m => m === 'USA' ? 'USA (eligible)' : m), 'Ringtone', 'Total'];
        // Sıfırlar boş bırakılıyor: 29 kolonluk sayfada 0'lar okumayı zorlaştırıyor.
        const body = rows.map(r => {
            const cells = markets.map(m => r.markets[m] || 0);
            const total = cells.reduce((a, b) => a + b, 0) + r.ringtone;
            return [r.item.kind, r.item.title, reportEra(r.item),
                    ...cells.map(v => v || ''), r.ringtone || '', total];
        });
        const grand = markets.reduce((a, m) => a + totals[m], 0) + ringtoneTotal;
        body.push(['TOTAL', 'All items', '', ...markets.map(m => totals[m]), ringtoneTotal, grand]);
        saveCSV(`timberlake-certifications-matrix-${stamp}.csv`, toCSV(headers, body));
        return;
    }
    // Detaylı döküm: önce okunan kolonlar, uzun gerekçe metinleri en sonda.
    const long = buildLongRows();
    const headers = ['Type', 'Title', 'Era', 'Country', 'Level', 'Units', 'Format',
                     'Certified at', 'Metric', 'Counted units', 'Award source',
                     'Official reported value', 'Threshold basis'];
    saveCSV(`timberlake-certifications-detailed-${stamp}.csv`,
        toCSV(headers, long.map(r => [
            r.type, r.title, r.era, r.country, r.level, r.units,
            r.format === 'ringtone' ? 'ringtone' : '',
            r.certified_at,
            r.metric === 'sales_equivalent' ? '' : r.metric,
            r.counted_units === r.units ? '' : r.counted_units,
            r.award_source, r.official_reported_value, r.threshold_basis
        ])));
}

// ── Excel çıktısı ──
// CSV biçimlendirme taşımadığı için okunması zordu: 33 kolonluk matriste başlık
// da eser adı da kayıp gidiyordu. Aynı iki tablo tek .xlsx dosyasında, başlık ve
// eser kolonu donmuş, filtreli, binlik ayraçlı ve TOTAL satırı kalın.
function downloadXlsx() {
    const stamp = new Date().toISOString().slice(0, 10);
    const { rows, markets, totals, ringtoneTotal } = buildMatrix();

    // Sheet 1 — Matrix: her eser × her pazar, seviyesiyle birlikte
    const matrixCols = [
        { header: 'Type', width: 9 },
        { header: 'Title', width: 30 },
        { header: 'Era', width: 26 },
        ...markets.map(m => ({ header: m === 'USA' ? 'USA (eligible)' : m, width: 15, type: 'number' })),
        { header: 'Ringtone', width: 15, type: 'number' },
        { header: 'Total', width: 15, type: 'number' }
    ];
    // Seviyeyi aynı hücreye yazmak sayıyı metne çevirir ve Excel'de toplam
    // alınamaz hale gelir. Bu yüzden üniteler burada, seviyeler birebir aynı
    // ızgarayla ikinci sayfada.
    const matrixRows = rows.map(r => {
        const cells = markets.map(m => r.markets[m] || '');
        const total = markets.reduce((a, m) => a + (r.markets[m] || 0), 0) + r.ringtone;
        return [r.item.kind, r.item.title, reportEra(r.item), ...cells, r.ringtone || '', total];
    });
    const grand = markets.reduce((a, m) => a + totals[m], 0) + ringtoneTotal;
    matrixRows.push(['TOTAL', 'All items', '', ...markets.map(m => totals[m]), ringtoneTotal, grand]);

    // Sheet 2 — Levels: matrisin aynısı, ama ünite yerine ödül seviyesi
    const levelCols = [
        { header: 'Type', width: 9 },
        { header: 'Title', width: 30 },
        { header: 'Era', width: 26 },
        ...markets.map(m => ({ header: m === 'USA' ? 'USA (eligible)' : m, width: 15 })),
        { header: 'Ringtone', width: 15 }
    ];
    const levelRows = rows.map(r => [
        r.item.kind, r.item.title, reportEra(r.item),
        ...markets.map(m => r.levels[m] || ''), r.ringtoneLevel || ''
    ]);

    // Sheet 3 — Detailed: ödül başına bir satır
    const long = buildLongRows();
    const detailCols = [
        { header: 'Type', width: 9 },
        { header: 'Title', width: 28 },
        { header: 'Era', width: 26 },
        { header: 'Country', width: 15 },
        { header: 'Level', width: 18 },
        { header: 'Units', width: 13, type: 'number' },
        { header: 'Format', width: 10 },
        { header: 'Certified at', width: 12 },
        { header: 'Metric', width: 14 },
        { header: 'Counted units', width: 13, type: 'number' },
        { header: 'Award source', width: 34, wrap: true },
        { header: 'Official reported value', width: 22, wrap: true },
        { header: 'Threshold basis', width: 70, wrap: true }
    ];
    const detailRows = long.map(r => [
        r.type, r.title, r.era, r.country, r.level, r.units,
        r.format === 'ringtone' ? 'ringtone' : '',
        r.certified_at,
        r.metric === 'sales_equivalent' ? '' : r.metric,
        r.counted_units === r.units ? '' : r.counted_units,
        r.award_source, r.official_reported_value, r.threshold_basis
    ]);

    const blob = buildXlsxBlob([
        { name: 'Matrix', columns: matrixCols, rows: matrixRows,
          freeze: { rows: 1, cols: 3 }, autoFilter: true, totalRow: true },
        { name: 'Levels', columns: levelCols, rows: levelRows,
          freeze: { rows: 1, cols: 3 }, autoFilter: true },
        { name: 'Detailed', columns: detailCols, rows: detailRows,
          freeze: { rows: 1, cols: 2 }, autoFilter: true }
    ]);

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `timberlake-certifications-${stamp}.xlsx`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderFullReport() {
    const { rows, markets, totals, ringtoneTotal } = buildMatrix();
    const flagHead = (flag, name) => `<span class="fr-flag">${flag}</span>${name}`;
    const head = ['Title',
        ...markets.map(m => flagHead(flagFor(m), m === 'USA' ? 'USA (eligible)' : m)),
        flagHead(flagFor('Ringtone'), 'Ringtone'), 'Total']
        .map(h => `<th>${h}</th>`).join('');

    let html = '';
    let lastKind = null;
    rows.forEach(r => {
        if (r.item.kind !== lastKind) {
            lastKind = r.item.kind;
            html += `<tr class="fr-group"><td colspan="${markets.length + 3}">${lastKind}s</td></tr>`;
        }
        const cells = markets.map(m => r.markets[m] || 0);
        const total = cells.reduce((a, b) => a + b, 0) + r.ringtone;
        const cell = (v, level) => {
            if (!v) return '<td class="zero">·</td>';
            const abbr = abbrevLevel(level);
            const badge = abbr
                ? `<span class="fr-lvl ${levelClass(abbr)}" title="${level}">${abbr}</span>`
                : '';
            return `<td>${v.toLocaleString()}${badge}</td>`;
        };
        html += `<tr data-search="${(r.item.title + ' ' + Object.keys(r.markets).join(' ')).toLowerCase().replace(/"/g, '')}">
            <td>${r.item.title}<span class="fr-item-era">${r.item.album_id || ''}</span></td>
            ${markets.map(m => cell(r.markets[m] || 0, r.levels[m])).join('')}
            ${cell(r.ringtone, r.ringtoneLevel)}
            <td>${total.toLocaleString()}</td>
        </tr>`;
    });

    const grand = markets.reduce((a, m) => a + totals[m], 0) + ringtoneTotal;
    const foot = `<tr><td>All items</td>${markets.map(m => `<td>${totals[m].toLocaleString()}</td>`).join('')}
        <td>${ringtoneTotal.toLocaleString()}</td><td>${grand.toLocaleString()}</td></tr>`;

    document.getElementById('fr-body').innerHTML =
        `<table class="fr-table"><thead><tr>${head}</tr></thead><tbody>${html}</tbody><tfoot>${foot}</tfoot></table>`;
    document.getElementById('fr-foot').innerHTML =
        `<span class="fr-legend"><b>G</b> Gold · <b>P</b> Platinum · <b>D</b> Diamond · <b>S</b> Silver (UK)</span>` +
        `${rows.length} items · ${markets.length} markets · ${grand.toLocaleString()} certified units. ` +
        `USA is the live eligible figure; every other column is an official certification. ` +
        `Ringtones sit in their own column but count toward the total. Where an award was granted on a ` +
        `stream threshold (Denmark) or a revenue threshold (Poland), the unit basis used is spelled out ` +
        `in the “Threshold basis” column of the export.`;
}

function filterFullReport(q) {
    const term = (q || '').trim().toLowerCase();
    document.querySelectorAll('#fr-body tbody tr').forEach(tr => {
        if (tr.classList.contains('fr-group')) { tr.style.display = term ? 'none' : ''; return; }
        tr.style.display = !term || (tr.dataset.search || '').includes(term) ? '' : 'none';
    });
}

function openFullReport() {
    renderFullReport();
    document.getElementById('full-report').hidden = false;
    document.body.style.overflow = 'hidden';
}

function closeFullReport() {
    document.getElementById('full-report').hidden = true;
    document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeFullReport();
});
document.addEventListener('click', e => {
    if (e.target && e.target.id === 'full-report') closeFullReport();
});
