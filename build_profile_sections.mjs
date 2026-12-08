import { writeFile } from 'node:fs/promises';
import { skillAxes } from './skill_axes.mjs';

const awards = [
  ['2nd place', 'Cognithon', 'IIIT Bhagalpur'],
  ['National finalist', 'India Innovates', 'Bharat Mandapam, New Delhi'],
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
  ${contents.trim()}
</svg>
`;
}

const projects = [
  {
    name: 'SurakshaAI', result: '260+ users in its first week',
    drawing: `<g class="glyph" stroke-linejoin="round">
      <path d="m24 79 44-60 56 13 37-14 67 35-46 42-72-18-44 20Z" fill="#263852"/>
      <path d="m52 62 148 17M67 38l151 21M87 24l-52 67m88-59L75 94m83-73-49 56m82-40-38 51" opacity=".65"/>
      <path d="m69 62 18-24 35 8-18 23Z" fill="#ac6e68" stroke="#e9a395"/>
      <path class="accent" d="m38 77 38-16 25-11 50 16 37-17" stroke-width="3"/>
      <circle cx="101" cy="50" r="5" fill="#ffd0ae"/></g>`,
  },
  {
    name: 'GridShare', result: '43.4% lower daytime forecast error',
    drawing: `<g font-size="13"><text x="14" y="31">Last reading</text><text x="239" y="31" text-anchor="end">41.66</text>
      <rect x="14" y="38" width="225" height="9" rx="4" fill="#8fa5d8"/>
      <text x="14" y="75">Random forest</text><text x="239" y="75" text-anchor="end">23.58</text>
      <rect x="14" y="82" width="127.35" height="9" rx="4" fill="#efa598"/></g>`,
  },
  {
    name: 'DepthWizard', result: '0.71 m median absolute height error',
    drawing: terrainMesh(),
  },
];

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

function projectHeader(project, compact) {
  const width = compact ? 360 : 896;
  const height = compact ? 204 : 134;
  const x = compact ? 18 : 30;
  const chart = compact ? 'translate(34 72) scale(1.14)' : 'translate(581 13)';
  return panel(width, height, project.name, `
    <text x="${x}" y="${compact ? 32 : 57}" font-size="${compact ? 24 : 32}" class="label">${project.name}</text>
    <text x="${x}" y="${compact ? 57 : 89}" font-size="${compact ? 16 : 21}" style="fill:#efac9e">${project.result}</text>
    <g transform="${chart}">
      <rect width="256" height="108" rx="8" fill="#172130" stroke="#46536b"/>
      <rect width="256" height="108" rx="8" fill="url(#grid)"/>
      ${project.drawing}
    </g>`);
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
      <text x="20" y="${compact ? 72 : 96}" class="detail" font-size="${compact ? 15 : 13.5}">${context}</text>
    </g>`;
  });
  return panel(width, height, 'Hackathon results', entries.join('\n  '));
}

function contactButton(label, glyph, primary = false) {
  const ink = primary ? '#211C24' : '#E4EAF6';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="112" height="44" viewBox="0 0 112 44" role="img" aria-label="${label}">
  <rect x=".5" y=".5" width="111" height="43" rx="9" fill="${primary ? '#EBA397' : '#1A2433'}" stroke="${primary ? '#F5BBAF' : '#52627D'}"/>
  <g transform="translate(9 12) scale(.82)" fill="none" stroke="${ink}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${glyph}</g>
  <text x="34" y="28" font-family="system-ui, Segoe UI, sans-serif" font-size="15" font-weight="650" fill="${ink}">${label}</text>
</svg>
`;
}

export async function buildProfileSections(assets, portrait) {
  const files = [
    ['skill-circuit.svg', skillAxes(false, portrait)], ['skill-circuit-mobile.svg', skillAxes(true, portrait)],
    ['competition-results.svg', awardPanel(false)], ['competition-results-mobile.svg', awardPanel(true)],
    ['contact-email.svg', contactButton('Email me', '<rect x="1" y="4" width="22" height="16" rx="3"/><path d="m2 6 10 7L22 6"/>', true)],
    ['contact-linkedin.svg', contactButton('LinkedIn', '<rect x="1" y="1" width="22" height="22" rx="4"/><path d="M7 10v8m5-8v8m0-5c0-4 6-4 6 0v5"/><circle cx="7" cy="6.5" r=".8"/>')],
    ['contact-github.svg', contactButton('GitHub', '<circle cx="6" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><circle cx="17" cy="5" r="2.5"/><path d="M6 8v8m11-8c0 6-9 6-11 8"/>')],
    ['contact-instagram.svg', contactButton('Instagram', '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.7"/><circle cx="18" cy="6" r=".7"/>')],
  ];
  for (const project of projects) {
    const name = project.name.toLowerCase();
    files.push([name + '-project.svg', projectHeader(project, false)], [name + '-project-mobile.svg', projectHeader(project, true)]);
  }
  await Promise.all(files.map(([file, svg]) => writeFile(new URL(file, assets), svg)));
}
