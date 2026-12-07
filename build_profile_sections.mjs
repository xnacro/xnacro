import { writeFile } from 'node:fs/promises';

const awards = [
  ['2nd place', 'Cognithon', 'IIIT Bhagalpur'],
  ['National finalist', 'India Innovates', 'Disaster relief technology'],
  ['Semifinalist', 'Flipkart GRiD', 'Engineering track'],
  ['2nd runner-up', 'Avinya', 'IIT Guwahati'],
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
  const systems = [
    {
      name: 'SurakshaAI', output: 'Map a safety signal',
      tools: ['Node.js + MySQL ingest incidents.', 'scikit-learn scores grid cells.', 'Leaflet displays the risk layers.'],
      drawing: `<g class="glyph" stroke-linejoin="round">
        <path d="m24 79 44-60 56 13 37-14 67 35-46 42-72-18-44 20Z" fill="#263852"/>
        <path d="m52 62 148 17M67 38l151 21M87 24l-52 67m88-59L75 94m83-73-49 56m82-40-38 51" opacity=".65"/>
        <path d="m69 62 18-24 35 8-18 23Z" fill="#ac6e68" stroke="#e9a395"/>
        <path class="accent" d="m38 77 38-16 25-11 50 16 37-17" stroke-width="3"/>
        <circle cx="101" cy="50" r="5" fill="#ffd0ae"/></g>`,
    },
    {
      name: 'GridShare', output: 'Forecast sunlight',
      tools: ['A random forest predicts irradiance', '15 minutes ahead. Bars show daytime', 'mean absolute error in W/m².'],
      drawing: `<g font-size="13"><text x="14" y="31">Last reading</text><text x="239" y="31" text-anchor="end">41.66</text>
        <rect x="14" y="38" width="225" height="9" rx="4" fill="#8fa5d8"/>
        <text x="14" y="75">Random forest</text><text x="239" y="75" text-anchor="end">23.58</text>
        <rect x="14" y="82" width="127.35" height="9" rx="4" fill="#efa598"/></g>`,
    },
    {
      name: 'DepthWizard', output: 'Reconstruct elevation',
      tools: ['DINOv2 encodes a single image.', 'A DPT decoder estimates height.', 'Three.js renders the flythrough.'],
      drawing: terrainMesh(),
    },
  ];
  const width = compact ? 320 : 896;
  const height = compact ? 829 : 285;
  const cards = systems.map(({name, output, tools, drawing}, index) => {
    const x = compact ? 32 : 22 + index * 296;
    const y = compact ? 12 + index * 272 : 16;
    const lines = tools.map((line, i) => `<text x="0" y="${196 + i * 20}" font-size="14" class="detail">${line}</text>`);
    return `<g transform="translate(${x} ${y})">
      <text x="0" y="18" font-size="13" font-weight="650" style="fill:#f1ad9f">${name}</text>
      <text x="0" y="50" font-size="24" class="label">${output}</text>
      <g transform="translate(0 64)">
        <rect width="256" height="108" rx="8" fill="#182235" stroke="#526078"/>
        <rect width="256" height="108" rx="8" fill="url(#grid)"/>${drawing}
      </g>
      ${lines.join('\n      ')}
    </g>`;
  });
  return panel(width, height, 'How three projects use the stack', cards.join('\n  '));
}

// Project a small illustrative height field onto an isometric grid.
function terrainMesh() {
  function point(x, y) {
    const hill = 42 * Math.exp(-((x - 4) ** 2 + (y - 3) ** 2) / 4);
    return `${128 + (x - y) * 14},${(32 + (x + y) * 4 - hill).toFixed(1)}`;
  }
  const lines = [];
  for (let i = 0; i <= 7; i++) {
    const axis = Array.from({ length: 8 }, (_, j) => j);
    lines.push(`<polyline points="${axis.map(j => point(i, j)).join(' ')}"/>`);
    lines.push(`<polyline stroke="#aebfed" points="${axis.map(j => point(j, i)).join(' ')}"/>`);
  }
  return `<g fill="none" stroke="#e99f91" stroke-width="1.5">${lines.join('')}</g>`;
}

function awardPanel(compact) {
  const width = compact ? 380 : 896;
  const height = compact ? awards.length * 84 : 125;
  const entries = awards.map(([place, event, context], i) => {
    const x = compact ? 0 : Math.round(i * width / awards.length);
    const y = compact ? i * 84 : 0;
    const separator = compact ? 'M18 0h344' : 'M0 18v89';
    const divider = i ? `\n      <path d="${separator}" stroke="#43516a"/>` : '';
    return `<g transform="translate(${x} ${y})">${divider}
      <path d="M21 ${compact ? 18 : 23}v13" stroke="${i ? '#aec1f1' : '#e99183'}" stroke-width="3"/>
      <text x="31" y="${compact ? 29 : 34}" style="fill:${i ? '#c2cff2' : '#f2ab9e'}" font-size="14" font-weight="650">${place}</text>
      <text x="19" y="${compact ? 53 : 70}" class="label" font-size="${compact ? 21 : 23}">${event}</text>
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
    ['stack-atlas.svg', stackPanel(false)], ['stack-atlas-mobile.svg', stackPanel(true)],
    ['hackathon-results.svg', awardPanel(false)], ['hackathon-results-mobile.svg', awardPanel(true)],
    ['email-prince.svg', contactButton('Email Prince', '<rect x="1" y="4" width="22" height="16" rx="3"/><path class="accent" d="m2 6 10 7L22 6"/>')],
    ['linkedin-prince.svg', contactButton('LinkedIn', '<rect x="1" y="1" width="22" height="22" rx="4"/><path d="M7 10v8m5-8v8m0-5c0-4 6-4 6 0v5"/><circle cx="7" cy="6.5" r=".8"/>')],
  ];
  await Promise.all(files.map(([file, svg]) => writeFile(new URL(file, assets), svg)));
}
