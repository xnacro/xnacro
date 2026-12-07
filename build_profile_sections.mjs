import { writeFile } from 'node:fs/promises';

const stack = [
  ['Languages', ['Python · TypeScript · JavaScript', 'SQL · C++ · Java'], '<path d="m20 24-10 10 10 10m28-20 10 10-10 10m-10-26-8 32"/>'],
  ['Web and maps', ['React · Next.js · Tailwind CSS', 'MapLibre GL · Leaflet'], '<path d="m8 20 16-6 20 6 16-6v36l-16 6-20-6-16 6Zm16-6v36m20-30v36"/><path class="accent" d="m12 40 16-10 12 7 15-9"/>'],
  ['APIs and real-time systems', ['FastAPI · Node.js', 'Redis · WebSockets'], '<rect x="9" y="24" width="14" height="20" rx="3"/><path d="M23 34h12m0-18v36m0-36h11m-11 18h11m-11 18h11"/><g class="accent"><circle cx="51" cy="16" r="4"/><circle cx="51" cy="34" r="4"/><circle cx="51" cy="52" r="4"/></g>'],
  ['Spatial data and routing', ['PostgreSQL · PostGIS', 'GeoJSON · Valhalla'], '<path d="m6 42 21-30 35 19M7 55l26-34 25 6M16 60l23-27 21 10" opacity=".55"/><path class="accent" d="m12 48 14-15 11 6 18-20"/><circle cx="12" cy="48" r="3"/><circle cx="55" cy="19" r="3"/>'],
  ['Machine learning and vision', ['scikit-learn · PyTorch · TensorFlow', 'OpenCV · NumPy · pandas'], '<path d="M9 24V12h12m26 0h12v12m0 20v12H47m-26 0H9V44"/><path d="M13 34q21-24 42 0-21 24-42 0Z"/><circle class="accent" cx="34" cy="34" r="6"/>'],
  ['Language models and retrieval', ['Transformers · LangChain'], '<path d="M13 14h26l9 9v10m-35-19v38h17m8-38v10h10M20 28h13m-13 8h9"/><circle class="accent" cx="43" cy="42" r="10"/><path class="accent" d="m50 49 9 9"/>'],
];

const awards = [
  ['2nd place', 'Cognithon', 'IIIT Bhagalpur'],
  ['National finalist', 'India Innovates', 'Disaster relief technology'],
  ['Semifinalist', 'Flipkart GRiD', 'Engineering track'],
];

const style = `<style>
  text { font-family: system-ui, "Segoe UI", sans-serif; fill: #f4f4f2; }
  .label { font-weight: 650; }
  .detail { fill: #c1cbdc; }
  .accent { stroke: #f0a195; }
  .glyph { fill: none; stroke: #afc1f2; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
  @media (prefers-reduced-motion: no-preference) {
    .glyph .accent { animation: highlight 1.4s ease-out both; }
  }
  svg:target .accent { animation: none; }
  @keyframes highlight { 0%, 100% { opacity: 1; } 35% { opacity: .4; } }
</style>`;

function panel(width, height, title, contents) {
  return `<svg xmlns="http://www.w3.org/2000/svg" id="still" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-labelledby="title">
  <title id="title">${title}</title>
  ${style}
  <defs>
    <linearGradient id="surface" x2="1" y2="1"><stop stop-color="#222d40"/><stop offset=".65" stop-color="#161d29"/><stop offset="1" stop-color="#1a202b"/></linearGradient>
    <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#acbce0" stroke-opacity=".14"/></pattern>
  </defs>
  <rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="14" fill="url(#surface)" stroke="#47546a"/>
  ${contents}
</svg>
`;
}

function stackPanel(compact) {
  const columns = compact ? 1 : 2;
  const width = compact ? 380 : 896;
  const cellWidth = width / columns;
  const cellHeight = compact ? 100 : 114;
  const height = stack.length / columns * cellHeight;
  const cells = stack.map(([name, lines, glyph], index) => {
    const x = (index % columns) * cellWidth;
    const y = Math.floor(index / columns) * cellHeight;
    const textX = compact ? 89 : 110;
    const top = compact ? 32 : 39;
    const tools = lines.map((line, i) =>
      `<text class="detail" x="${textX}" y="${top + 25 + i * 21}" font-size="15">${line}</text>`,
    ).join('\n    ');
    const divider = y ? `\n      <path d="M17 0h${cellWidth - 34}" stroke="#3b475b"/>` : '';
    return `<g transform="translate(${x} ${y})">${divider}
      <g transform="translate(${compact ? 12 : 20} ${(cellHeight - 68) / 2})">
        <rect width="68" height="68" rx="12" fill="#202b40" stroke="#4f5e79"/>
        <rect width="68" height="68" rx="12" fill="url(#grid)"/>
        <g class="glyph">${glyph}</g>
      </g>
      <text class="label" x="${textX}" y="${top}" font-size="${compact ? 17 : 19}">${name}</text>
      ${tools}
    </g>`;
  });
  if (!compact) cells.unshift(`<path d="M448 15v${height - 30}" stroke="#3b475b"/>`);
  return panel(width, height, 'Tech stack', cells.join('\n  '));
}

function awardPanel(compact) {
  const width = compact ? 380 : 896;
  const height = compact ? 252 : 125;
  const entries = awards.map(([place, event, context], i) => {
    const x = compact ? 0 : Math.round(i * width / 3);
    const y = compact ? i * 84 : 0;
    const separator = compact ? 'M18 0h344' : 'M0 18v89';
    const divider = i ? `\n      <path d="${separator}" stroke="#43516a"/>` : '';
    return `<g transform="translate(${x} ${y})">${divider}
      <path d="M21 ${compact ? 18 : 23}v13" stroke="${i ? '#aec1f1' : '#e99183'}" stroke-width="3"/>
      <text x="31" y="${compact ? 29 : 34}" style="fill:${i ? '#c2cff2' : '#f2ab9e'}" font-size="14" font-weight="650">${place}</text>
      <text x="19" y="${compact ? 53 : 70}" class="label" font-size="${compact ? 21 : 27}">${event}</text>
      <text x="20" y="${compact ? 72 : 96}" class="detail" font-size="15">${context}</text>
    </g>`;
  });
  return panel(width, height, 'Hackathon results', entries.join('\n  '));
}

function contactButton(label, glyph) {
  return panel(170, 46, label, `<g transform="translate(15 11)" class="glyph">${glyph}</g>
  <text x="49" y="29" class="label" font-size="16">${label}</text>`);
}

export async function buildProfileSections(assets) {
  const files = [
    ['toolkit.svg', stackPanel(false)], ['toolkit-mobile.svg', stackPanel(true)],
    ['honours.svg', awardPanel(false)], ['honours-mobile.svg', awardPanel(true)],
    ['email-prince.svg', contactButton('Email Prince', '<rect x="1" y="4" width="22" height="16" rx="3"/><path class="accent" d="m2 6 10 7L22 6"/>')],
    ['linkedin-prince.svg', contactButton('LinkedIn', '<rect x="1" y="1" width="22" height="22" rx="4"/><path d="M7 10v8m5-8v8m0-5c0-4 6-4 6 0v5"/><circle cx="7" cy="6.5" r=".8"/>')],
  ];
  await Promise.all(files.map(([file, svg]) => writeFile(new URL(file, assets), svg)));
}
