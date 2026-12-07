import { writeFile } from 'node:fs/promises';
import { techOrbit } from './tech_orbit.mjs';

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

export async function buildProfileSections(assets, portrait) {
  const files = [
    ['tech-orbit.svg', techOrbit(false, portrait)], ['tech-orbit-mobile.svg', techOrbit(true, portrait)],
    ['hackathon-results.svg', awardPanel(false)], ['hackathon-results-mobile.svg', awardPanel(true)],
    ['email-prince.svg', contactButton('Email Prince', '<rect x="1" y="4" width="22" height="16" rx="3"/><path class="accent" d="m2 6 10 7L22 6"/>')],
    ['linkedin-prince.svg', contactButton('LinkedIn', '<rect x="1" y="1" width="22" height="22" rx="4"/><path d="M7 10v8m5-8v8m0-5c0-4 6-4 6 0v5"/><circle cx="7" cy="6.5" r=".8"/>')],
  ];
  await Promise.all(files.map(([file, svg]) => writeFile(new URL(file, assets), svg)));
}
