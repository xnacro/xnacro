import { readFile, writeFile } from 'node:fs/promises';
import { buildProfileSections } from './build_profile_sections.mjs';

const assets = new URL('./assets/', import.meta.url);
const portrait = (await readFile(new URL('mine.webp', assets))).toString('base64');

const milestones = [
  ['2024', 'Full-stack development', ['MERN apps, REST APIs, and relational databases.']],
  ['2025', 'Applied ML and hackathons', ['Scikit-learn models and NLP for news extraction.']],
  ['2026', 'Hackathon results', ['2nd at Cognithon · India Innovates finalist', 'Flipkart GRiD semifinalist']],
  ['Now', 'Building SurakshaAI', ['Incident mapping and spatial risk models.']],
];

const layouts = [
  { file: 'builder-journey.svg', width: 896, height: 432, stage: [16, 16, 302, 400], pass: '', content: [363, 63], headingSize: 52 },
  { file: 'builder-journey-mobile.svg', width: 420, height: 714, stage: [12, 12, 396, 326], pass: 'translate(71 0) scale(.84)', content: [24, 359], headingSize: 42 },
];

function builderPass() {
  return `<g class="pass">
    <rect x="137" y="-18" width="28" height="93" rx="2" fill="url(#strap)" />
    <path d="M143 -14v76m16 -76v76" stroke="#9DAEDC" stroke-opacity=".32" stroke-dasharray="1 3" />
    <rect x="142" y="66" width="18" height="33" rx="5" fill="#7B899D" />
    <rect x="133" y="62" width="36" height="17" rx="5" fill="url(#metal)" stroke="#C3D0E1" />
    <rect x="49" y="93" width="210" height="285" rx="15" fill="#070D16" opacity=".65" />
    <g clip-path="url(#pass-edge)">
      <rect x="46" y="88" width="210" height="285" fill="#181F2A" />
      <rect x="46" y="88" width="210" height="36" fill="#E99183" />
      <rect x="132" y="96" width="38" height="6" rx="3" fill="#181F2A" />
      <text x="60" y="114" class="mono" font-size="10.5" fill="#201B24">BUILDER PASS</text>
      <text x="242" y="114" class="mono" font-size="10.5" fill="#201B24" text-anchor="end">2026</text>
      <rect x="60" y="137" width="182" height="134" rx="8" fill="url(#photo)" />
      <g clip-path="url(#portrait-edge)">
        <circle cx="151" cy="220" r="61" fill="none" stroke="#97AEF5" stroke-opacity=".28" />
        <image href="data:image/webp;base64,${portrait}" x="72" y="130" width="160" height="150" />
      </g>
      <rect x="60.5" y="137.5" width="181" height="133" rx="7.5" fill="none" stroke="#8393BA" stroke-opacity=".37" />
      <text x="60" y="298" fill="#F4F4F2" font-size="25" font-weight="700" letter-spacing="-.7">Prince Tiwari</text>
      <text x="61" y="318" fill="#B9C5D8" font-size="14">Software engineer</text>
      <path d="M61 333H241" stroke="#384557" />
      <text x="61" y="355" class="mono" fill="#C2CEF1" font-size="12">@xnacro</text>
      <path d="M183 342v14m8 -14v14m9 -14v14m8 -14v14m7 -14v14m8 -14v14m10 -14v14m7 -14v14" stroke="#BCC7DE" stroke-width="1.3" />
      <path d="M187 342v14m11 -14v14m14 -14v14m7 -14v14m8 -14v14m10 -14v14" stroke="#E99183" stroke-width="2.2" />
    </g>
    <rect x="46.5" y="88.5" width="209" height="284" rx="14.5" fill="none" stroke="#7989A9" stroke-opacity=".58" />
  </g>`;
}

function timeline() {
  const rowPositions = [119, 174, 229, 301];
  const rows = milestones.map(([date, title, details], index) => {
    const current = index === milestones.length - 1;
    const detailLines = details.map((line, lineIndex) =>
      `<text x="69" y="${25 + lineIndex * 18}" class="detail">${line}</text>`,
    ).join('\n      ');

    return `<g transform="translate(0 ${rowPositions[index]})">
      <circle cx="5" cy="-5" r="5" class="${current ? 'current-dot' : 'milestone-dot'}" />
      <text x="19" y="0" class="mono ${current ? 'current-date' : 'date'}">${date}</text>
      <text x="69" y="0" class="milestone">${title}</text>
      ${detailLines}
    </g>`;
  }).join('\n    ');

  return `<path d="M5 114v182" fill="none" stroke="#43516A" stroke-width="1.5" />
    <path class="timeline-trace" d="M5 114v182" pathLength="182" fill="none" stroke="#E99183" stroke-width="2" stroke-linecap="round" />
    ${rows}`;
}

function renderProfile({ width, height, stage, pass, content, headingSize }, timelineMarkup) {
  const [stageX, stageY, stageWidth, stageHeight] = stage;
  const [contentX, contentY] = content;

  return `<svg xmlns="http://www.w3.org/2000/svg" id="still" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title description">
  <title id="title">Prince Tiwari — The journey so far</title>
  <desc id="description">A hanging builder pass for Prince Tiwari next to a timeline from full-stack development in 2024 to building SurakshaAI.</desc>
  <defs>
    <style>
      svg { font-family: system-ui, -apple-system, "Segoe UI", sans-serif; fill: #F4F4F2; }
      .mono { font-family: ui-monospace, Consolas, monospace; font-weight: 700; }
      .headline { font-size: ${headingSize}px; font-weight: 700; letter-spacing: -2px; }
      .subtitle { font-size: 15px; fill: #B7C2D2; }
      .date, .current-date { font-size: 13px; fill: #B8C8F8; }
      .current-date { fill: #F3A99A; }
      .milestone { font-size: 17px; font-weight: 650; }
      .detail { font-size: 14px; fill: #B7C2D2; }
      .milestone-dot { fill: #141A24; stroke: #A6B9F1; stroke-width: 1.5; }
      .current-dot { fill: #F3A99A; }
      .pass { transform-origin: 151px 0; transform: rotate(-4deg); }
      .timeline-trace { opacity: 0; stroke-dasharray: 18 190; stroke-dashoffset: 19; }
      @media (prefers-reduced-motion: no-preference) {
        .pass { animation: settle 2.75s ease-in-out; }
        .timeline-trace { animation: trace 1.55s .45s ease-in-out; }
        .current-dot { animation: arrive .65s 1.55s ease-out; }
      }
      svg:target .pass, svg:target .timeline-trace, svg:target .current-dot { animation: none; }
      @keyframes settle {
        0%, 100% { transform: rotate(-4deg); }
        23% { transform: rotate(2.4deg); }
        49% { transform: rotate(-7deg); }
        71% { transform: rotate(-2.7deg); }
        88% { transform: rotate(-4.45deg); }
      }
      @keyframes trace {
        0% { opacity: 0; stroke-dashoffset: 19; }
        15%, 78% { opacity: 1; }
        100% { opacity: 0; stroke-dashoffset: -183; }
      }
      @keyframes arrive {
        0%, 100% { stroke: #F3A99A; stroke-width: 0; stroke-opacity: 0; }
        30% { stroke: #F3A99A; stroke-width: 7; stroke-opacity: .35; }
      }
    </style>
    <linearGradient id="background" x2="1" y2="1">
      <stop stop-color="#1C2533" />
      <stop offset=".68" stop-color="#141A24" />
      <stop offset="1" stop-color="#171C27" />
    </linearGradient>
    <radialGradient id="stage" cx=".5" cy=".4" r=".74">
      <stop stop-color="#293754" />
      <stop offset="1" stop-color="#171E2E" />
    </radialGradient>
    <pattern id="grid" width="23" height="23" patternUnits="userSpaceOnUse">
      <path d="M23 0H0V23" fill="none" stroke="#A5B6E7" stroke-opacity=".11" />
    </pattern>
    <linearGradient id="strap">
      <stop stop-color="#475C96" />
      <stop offset=".53" stop-color="#647DB7" />
      <stop offset="1" stop-color="#495C93" />
    </linearGradient>
    <linearGradient id="metal" x2="0" y2="1">
      <stop stop-color="#B0BCCE" />
      <stop offset="1" stop-color="#778699" />
    </linearGradient>
    <linearGradient id="photo" x2="1" y2="1">
      <stop stop-color="#3C4C70" />
      <stop offset="1" stop-color="#1C253A" />
    </linearGradient>
    <clipPath id="stage-edge">
      <rect width="${stageWidth}" height="${stageHeight}" rx="13" />
    </clipPath>
    <clipPath id="pass-edge">
      <rect x="46" y="88" width="210" height="285" rx="15" />
    </clipPath>
    <clipPath id="portrait-edge">
      <rect x="60" y="137" width="182" height="134" rx="8" />
    </clipPath>
  </defs>
  <rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="20" fill="url(#background)" stroke="#3E4A60" />
  <g transform="translate(${stageX} ${stageY})">
    <g clip-path="url(#stage-edge)">
      <rect width="${stageWidth}" height="${stageHeight}" fill="url(#stage)" />
      <rect width="${stageWidth}" height="${stageHeight}" fill="url(#grid)" />
      <g${pass ? ` transform="${pass}"` : ''}>
        ${builderPass()}
      </g>
    </g>
    <rect x=".5" y=".5" width="${stageWidth - 1}" height="${stageHeight - 1}" rx="12.5" fill="none" stroke="#566584" stroke-opacity=".58" />
  </g>
  <g transform="translate(${contentX} ${contentY})">
    <text x="0" y="35" class="headline">The journey so far</text>
    <text x="1" y="64" class="subtitle">Full-stack development, hackathons, and spatial AI.</text>
    <path d="M0 86H${width - contentX - stageX - 12}" stroke="#3B475D" />
    ${timelineMarkup}
  </g>
</svg>
`;
}

const timelineMarkup = timeline();
await buildProfileSections(assets, portrait);
await Promise.all(layouts.map(layout =>
  writeFile(new URL(layout.file, assets), renderProfile(layout, timelineMarkup)),
));
