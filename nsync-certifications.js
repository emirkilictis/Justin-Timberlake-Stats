const formatUnits = new Intl.NumberFormat('en-US');
const formatDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' });

function createTable(label, headings) {
    const table = document.createElement('table');
    table.createCaption().textContent = label;
    const header = table.createTHead().insertRow();
    for (const heading of headings) {
        const cell = document.createElement('th');
        cell.scope = 'col';
        cell.textContent = heading;
        header.append(cell);
    }
    return table;
}

function addTableRow(tableBody, heading, cells) {
    const row = tableBody.insertRow();
    const rowHeading = document.createElement('th');
    rowHeading.scope = 'row';
    rowHeading.textContent = heading;
    row.append(rowHeading);
    for (const cell of cells) row.insertCell().append(cell);
}

function renderReleases(releases, sources, section, marketTotals, category) {
    let total = 0;
    for (const release of releases) {
        const details = document.createElement('details');
        const summary = document.createElement('summary');
        const table = createTable(release.title, ['Market', 'Award', 'Units']);
        const body = table.createTBody();
        let releaseTotal = 0;

        for (const [market, organization, award, units, source = release.source] of release.awards) {
            const link = document.createElement('a');
            link.href = sources[source];
            link.textContent = `${award} · ${organization}`;
            addTableRow(body, market, [link, formatUnits.format(units)]);
            if (marketTotals) {
                if (!marketTotals.has(market)) marketTotals.set(market, { albums: 0, singles: 0 });
                marketTotals.get(market)[category] += units;
            }
            releaseTotal += units;
        }

        const unitsLabel = document.createElement('span');
        unitsLabel.textContent = formatUnits.format(releaseTotal);
        summary.append(release.title, unitsLabel);
        details.append(summary, table);
        section.append(details);
        total += releaseTotal;
    }
    return total;
}

async function loadCertifications() {
    const response = await fetch('data/nsync-certifications.json');
    if (!response.ok) throw new Error(`Certification data returned ${response.status}`);
    const { asOf, sources, albums, singles, videos } = await response.json();
    const marketTotals = new Map();
    const albumTotal = renderReleases(albums, sources, document.getElementById('albums'), marketTotals, 'albums');
    const singleTotal = renderReleases(singles, sources, document.getElementById('singles'), marketTotals, 'singles');
    const videoTotal = renderReleases(videos, sources, document.getElementById('videos'));
    const marketTable = createTable('Album and single awards by market', ['Market', 'Albums', 'Singles', 'Total']);
    const marketBody = marketTable.createTBody();
    const markets = [...marketTotals].sort(([, a], [, b]) => (b.albums + b.singles) - (a.albums + a.singles));

    for (const [market, { albums, singles }] of markets) {
        addTableRow(marketBody, market, [albums, singles, albums + singles].map(units => formatUnits.format(units)));
    }

    document.getElementById('markets').append(marketTable);
    document.getElementById('album-total').textContent = formatUnits.format(albumTotal);
    document.getElementById('single-total').textContent = formatUnits.format(singleTotal);
    document.getElementById('video-total').textContent = formatUnits.format(videoTotal);
    document.getElementById('certified-total').textContent = formatUnits.format(albumTotal + singleTotal);
    const date = document.getElementById('snapshot-date');
    date.dateTime = asOf;
    date.textContent = formatDate.format(new Date(asOf));
    document.getElementById('certification-data').hidden = false;
    document.getElementById('certification-status').hidden = true;
}

loadCertifications().catch(() => {
    document.getElementById('certification-status').textContent = 'Certification data could not be loaded. Refresh to try again.';
});
