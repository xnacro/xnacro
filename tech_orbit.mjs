const groups = [
  { name: 'Languages', color: '#F3A99A', icon: 'm7 5-5 5 5 5m6-10 5 5-5 5', tools: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'PHP', 'C++'] },
  { name: 'Apps &amp; APIs', color: '#99C2FF', icon: 'm2 7 8-4 8 4-8 4Zm1 4 7 4 7-4m-14 4 7 4 7-4', tools: ['React', 'Next.js', 'Tailwind CSS', 'EJS', 'Node.js', 'Express', 'FastAPI', 'Spring Boot', 'Socket.IO', 'WebSockets'] },
  { name: 'Data &amp; storage', color: '#82D6C2', icon: 'M3 5a7 3 0 1 0 14 0a7 3 0 1 0-14 0Zm0 0v10a7 3 0 0 0 14 0V5M3 10a7 3 0 0 0 14 0', tools: ['MySQL', 'PostgreSQL', 'PostGIS', 'Redis', 'GeoJSON', 'OpenStreetMap', 'Valhalla'] },
  { name: 'Maps &amp; 3D', color: '#EAC486', icon: 'M10 18s6-6 6-10a6 6 0 1 0-12 0c0 4 6 10 6 10Zm0-13a3 3 0 1 1 0 6a3 3 0 1 1 0-6Z', tools: ['Leaflet', 'Mapbox', 'MapLibre GL', 'Chart.js', 'Three.js'] },
  { name: 'ML &amp; testing', color: '#C1A8F1', icon: 'M2 16V3m0 13h16M4 13l4-5 3 3 7-8', tools: ['scikit-learn', 'Prophet', 'PyTorch', 'TensorFlow', 'OpenCV', 'pandas', 'NumPy', 'pytest'] },
  { name: 'OCR &amp; retrieval', color: '#8FD4DF', icon: 'M4 2h9l3 3v5m-12-8v15h6M7 6h5m-5 3h3m3 2a3 3 0 1 0 0 6a3 3 0 1 0 0-6Zm2 5 3 3', tools: ['Tesseract OCR', 'pdfplumber', 'Transformers', 'LangChain'] },
];

function chip(group, names, compact) {
  const longest = Math.max(...names.map(name => name.length));
  const width = Math.max(compact ? 65 : 82, (compact ? 25 : 36) + Math.ceil(longest * (compact ? 8.1 : 8.3)));
  const mark = compact ? `<circle cx="8" cy="17" r="2.5" fill="${group.color}"/>`
    : `<path transform="translate(8 9) scale(.8)" d="${group.icon}" fill="none" stroke="${group.color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`;
  const rows = names.map((name, index) => `<text x="${compact ? 16 : 30}" y="${22 + 34 * index}" class="tool">${name}</text>`);
  return `<svg x="-${width / 2}" y="-17" width="${width}" height="34" overflow="hidden">
    <rect x=".5" y=".5" width="${width - 1}" height="33" rx="12" fill="#192333" stroke="${group.color}" stroke-opacity=".68"/>
    ${mark}
    <g class="names" style="--cycle:${names.length * 3.2}s;--count:${names.length};--end:-${names.length * 34}px">
      ${rows.join('\n      ')}
    </g>
  </svg>`;
}

// Stretch a circular orbit into an ellipse. The inverse transforms keep each label upright and undistorted.
function ring(rx, ry, duration, phase, contents, compact = false) {
  const stretch = ry / rx;
  const nodes = contents.map(({ group, names }, index) => {
    const angle = phase + index * 360 / contents.length;
    return `<g transform="rotate(${angle}) translate(${rx} 0) rotate(${-angle})" style="--offset:-${index * 0.4}s">
      <g class="upright"><g transform="scale(1 ${1 / stretch})">${chip(group, names, compact)}</g></g>
    </g>`;
  });
  return `<ellipse rx="${rx}" ry="${ry}" fill="none" stroke="#7489AE" stroke-opacity=".6"/>
    <g transform="scale(1 ${stretch})" style="--period:${duration}s">
      <g class="spin">${nodes.join('\n      ')}</g>
    </g>`;
}

function legend(compact) {
  const columns = compact ? 3 : 6;
  const stride = compact ? 138 : 145;
  return groups.map(({ name, color, icon }, index) => {
    const x = (compact ? 14 : 22) + index % columns * stride;
    const y = (compact ? 397 : 462) + Math.floor(index / columns) * 29;
    return `<g transform="translate(${x} ${y})">
      <path transform="translate(0 -12) scale(.75)" d="${icon}" stroke="${color}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="21" font-size="${compact ? 13 : 14}" fill="#CCD6E7">${name}</text>
    </g>`;
  }).join('\n  ');
}

export function techOrbit(compact, portrait) {
  const width = compact ? 420 : 896;
  const height = compact ? 448 : 486;
  const cy = compact ? 190 : 220;
  const radius = compact ? 36 : 52;
  const plate = compact ? 94 : 122;
  const nameY = compact ? 22 : 30;
  const satellites = groups.map(group => ({ group, names: group.tools }));
  const orbit = compact
    ? ring(135, 151, 68, -70, satellites, true)
    : [
      ring(350, 190, 90, -72, groups.map(group => ({ group, names: group.tools.filter((_, i) => i % 2 === 0) }))),
      ring(192, 110, 67, -42, groups.map(group => ({ group, names: group.tools.filter((_, i) => i % 2 === 1) }))),
    ].join('\n    ');
  return `<svg xmlns="http://www.w3.org/2000/svg" id="still" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title desc">
  <title id="title">Prince Tiwari’s tech stack</title>
  <desc id="desc">Technologies revolve around Prince’s portrait. Colors and symbols indicate six areas. Each label cycles through tools in its area.</desc>
  <style>
    text { font-family: system-ui, "Segoe UI", sans-serif; }
    .tool { font-size: 15px; font-weight: 600; fill: #F4F5F9; }
    @media (prefers-reduced-motion: no-preference) {
      .spin, .upright { transform-origin: 0 0; animation: revolve var(--period) linear infinite; }
      .upright { animation-direction: reverse; }
      .names { animation: change-name var(--cycle) steps(var(--count), end) var(--offset) infinite; }
    }
    svg:target .spin, svg:target .upright, svg:target .names { animation: none; }
    @keyframes revolve { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes change-name { from { transform: translateY(0); } to { transform: translateY(var(--end)); } }
  </style>
  <defs>
    <radialGradient id="night" cx="50%" cy="45%" r="70%"><stop stop-color="#2B3953"/><stop offset=".64" stop-color="#172131"/><stop offset="1" stop-color="#101722"/></radialGradient>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="1" fill="#99B3D9" opacity=".17"/></pattern>
    <clipPath id="face"><circle r="${radius}"/></clipPath>
  </defs>
  <rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="18" fill="url(#night)" stroke="#43516A"/>
  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="18" fill="url(#dots)"/>
  <g transform="translate(${width / 2} ${cy})">
    <ellipse rx="${compact ? 86 : 272}" ry="${compact ? 102 : 142}" fill="none" stroke="#768AA8" stroke-opacity=".45" stroke-dasharray="1 7"/>
    ${orbit}
    <circle r="${radius + 7}" fill="#1D293A" stroke="#F2A89A" stroke-opacity=".64"/>
    <circle r="${radius}" fill="#33435D"/>
    <image href="data:image/webp;base64,${portrait}" x="-${radius * 1.12}" y="-${radius * 1.08}" width="${radius * 2.24}" height="${radius * 2.24}" clip-path="url(#face)"/>
    <circle r="${radius}" fill="none" stroke="#BECBF0" stroke-opacity=".7"/>
    <rect x="-${plate / 2}" y="${nameY}" width="${plate}" height="24" rx="12" fill="#ECA193"/>
    <text y="${nameY + 17}" text-anchor="middle" fill="#1B202C" font-size="${compact ? 14 : 16}" font-weight="700">Prince Tiwari</text>
  </g>
  <path d="M16 ${compact ? 370 : 435}H${width - 16}" stroke="#42516A"/>
  ${legend(compact)}
</svg>
`;
}
