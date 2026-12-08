const groups = [
  { name: 'Languages', color: '#F3A99A', tools: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'PHP', 'C++'] },
  { name: 'Apps &amp; APIs', color: '#99C2FF', tools: ['React', 'Next.js', 'Tailwind CSS', 'EJS', 'Node.js', 'Express', 'FastAPI', 'Spring Boot', 'Socket.IO', 'WebSockets'] },
  { name: 'Data &amp; storage', color: '#82D6C2', tools: ['MySQL', 'PostgreSQL', 'PostGIS', 'Redis', 'GeoJSON', 'OpenStreetMap', 'Valhalla'] },
  { name: 'Maps &amp; 3D', color: '#EAC486', tools: ['Leaflet', 'Mapbox', 'MapLibre GL', 'Chart.js', 'Three.js'] },
  { name: 'ML &amp; testing', color: '#C1A8F1', tools: ['scikit-learn', 'Prophet', 'PyTorch', 'TensorFlow', 'OpenCV', 'pandas', 'NumPy', 'pytest'] },
  { name: 'OCR &amp; retrieval', color: '#8FD4DF', tools: ['Tesseract OCR', 'pdfplumber', 'Transformers', 'LangChain'] },
];

function chip(group, names, compact) {
  const width = compact ? 124 : 168;
  const row = 29;
  const tools = names.map((name, i) => `<text x="${width / 2}" y="${21 + i * row}" class="tool">${name}</text>`);
  return `<svg x="-${width / 2}" y="-21" width="${width}" height="42" overflow="hidden">
    <rect x="3" y="1" width="${width - 6}" height="40" rx="9" fill="#192331"/>
    <text x="${width / 2}" y="13" font-size="${compact ? 10 : 11}" font-weight="600" fill="${group.color}">${group.name}</text>
    <svg y="14" width="${width}" height="${row}" overflow="hidden">
      <g class="names" style="--cycle:${names.length * 4.5}s;--count:${names.length};--end:-${names.length * row}px">${tools.join("")}</g>
    </svg>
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

export function techOrbit(compact, portrait) {
  const width = compact ? 420 : 896;
  const height = compact ? 300 : 270;
  const cy = height / 2;
  const radius = compact ? 33 : 44;
  const satellites = groups.map(group => ({ group, names: group.tools }));
  const orbit = ring(compact ? 136 : 316, compact ? 111 : 90, 108, -90, satellites, compact);
  return `<svg xmlns="http://www.w3.org/2000/svg" id="still" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title desc">
  <title id="title">Prince Tiwari’s tech stack</title>
  <desc id="desc">Six skill areas revolve around Prince’s portrait, cycling through the tools he uses in each.</desc>
  <style>
    text { text-anchor: middle; font-family: system-ui, "Segoe UI", sans-serif; }
    .tool { font-size: ${compact ? 15 : 18}px; font-weight: 600; fill: #F4F5F9; }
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
    <clipPath id="face"><circle r="${radius}"/></clipPath>
  </defs>
  <rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="18" fill="url(#night)" stroke="#43516A"/>
  <g transform="translate(${width / 2} ${cy})">
    ${orbit}
    <circle r="${radius + 7}" fill="#1D293A" stroke="#F2A89A" stroke-opacity=".64"/>
    <circle r="${radius}" fill="#33435D"/>
    <image href="data:image/webp;base64,${portrait}" x="-${radius * 1.12}" y="-${radius * 1.08}" width="${radius * 2.24}" height="${radius * 2.24}" clip-path="url(#face)"/>
    <circle r="${radius}" fill="none" stroke="#BECBF0" stroke-opacity=".7"/>
  </g>
</svg>
`;
}
