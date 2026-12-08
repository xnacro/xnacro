// The four main branches use the technical skills listed on Prince's résumé.
const axes = [
  {
    label: 'Languages', color: '#F2AD9F',
    mark: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-14-3 16"/>',
    skills: ['JavaScript (ES6+)', 'Python', 'SQL', 'PHP', 'Java'],
  },
  {
    label: 'Frontend', color: '#ABC8F8',
    mark: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20m-14 1v9"/>',
    skills: ['React', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Chart.js', 'Three.js'],
  },
  {
    label: 'Backend', color: '#8CD4BD',
    mark: '<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6.5h2m-2 11h2"/>',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'Spring Boot', 'REST APIs', 'JWT auth', 'Socket.IO'],
  },
  {
    label: 'Machine learning', color: '#CEB4F0',
    mark: '<path d="m5 16 7-10 7 10H5Z"/><g fill="#1B2637"><circle cx="5" cy="16" r="2.4"/><circle cx="12" cy="6" r="2.4"/><circle cx="19" cy="16" r="2.4"/></g>',
    skills: ['scikit-learn', 'pandas', 'NumPy', 'Prophet', 'Random Forest', 'Isolation Forest', 'DINOv2', 'NLP', 'OCR'],
  },
];

function layoutBadges(skills, available, compact) {
  const fontSize = compact ? 12.5 : 14;
  const badgeHeight = compact ? 22 : 26;
  const gap = compact ? 4 : 6;
  let x = 0, y = 0;
  const badges = skills.map(name => {
    // Monospace labels give predictable wrapping in a self-contained SVG.
    const width = Math.ceil(name.length * fontSize * .62) + (compact ? 12 : 18);
    if (x > 0 && x + width > available) {
      x = 0;
      y += badgeHeight + gap;
    }
    const badge = `<g class="badge" transform="translate(${x} ${y})">
      <rect width="${width}" height="${badgeHeight}" rx="6" fill="currentColor" fill-opacity=".07" stroke="currentColor" stroke-opacity=".43"/>
      <text x="${width / 2}" y="${badgeHeight / 2}" dy=".34em" class="skill" text-anchor="middle" font-size="${fontSize}">${name}</text>
    </g>`;
    x += width + gap;
    return badge;
  });
  return { height: y + badgeHeight, svg: badges.join('\n      ') };
}

function circuit(cx, cy, rim, endX, endY, color, index, compact) {
  const sx = Math.sign(endX - cx), sy = Math.sign(endY - cy);
  const x = cx + sx * rim * Math.SQRT1_2;
  const y = cy + sy * rim * Math.SQRT1_2;
  // Leave a straight run where the trace plugs into the panel edge.
  const dx = Math.abs(endX - x) - (compact ? 0 : 14);
  const dy = Math.abs(endY - y) - (compact ? 10 : 0);
  const diagonal = Math.min(dx, dy);
  const route = `M${x} ${y} h${sx * (dx - diagonal)} v${sy * (dy - diagonal)} l${sx * diagonal} ${sy * diagonal} L${endX} ${endY}`;
  const delay = `--delay:-${index * 1.05}s`;
  const angle = Math.atan2(sy, sx) * 180 / Math.PI;
  return {
    trace: `<g fill="none" stroke="${color}" stroke-linecap="round" stroke-linejoin="round" style="${delay}">
      <path d="${route}" stroke-width="7" opacity=".09"/>
      <path d="${route}" stroke-width="1.8" opacity=".75"/>
      <path class="signal" d="${route}" pathLength="100"/>
      <path class="spark" d="${route}" pathLength="100" stroke="#F4F8FF"/>
    </g>`,
    sockets: `<g stroke="${color}" style="${delay}">
      <circle cx="${cx}" cy="${cy}" r="${rim}" fill="none" stroke-width="2.4" pathLength="100" stroke-dasharray="12 88" transform="rotate(${angle - 21.6} ${cx} ${cy})"/>
      <circle cx="${x}" cy="${y}" r="3.3" fill="#141F30" stroke-width="1.7"/>
      <circle class="arrival" cx="${endX}" cy="${endY}" r="8" fill="none" stroke-width="2"/>
      <circle cx="${endX}" cy="${endY}" r="4.3" fill="#172132" stroke-width="1.7"/>
      <circle cx="${endX}" cy="${endY}" r="1.5" fill="${color}" stroke="none"/>
    </g>`,
  };
}

export function skillAxes(compact, portrait) {
  const width = compact ? 360 : 896;
  const margin = compact ? 10 : 20;
  const boxWidth = compact ? 165 : 303;
  const indent = compact ? 9 : 16;
  const badgeTop = compact ? 42 : 46;
  const layouts = axes.map(axis => layoutBadges(axis.skills, boxWidth - 2 * indent, compact));
  const rowHeight = start => badgeTop + Math.max(layouts[start].height, layouts[start + 1].height) + indent;
  const topHeight = rowHeight(0), bottomHeight = rowHeight(2);
  const gutter = compact ? 122 : 22;
  const height = 2 * margin + topHeight + gutter + bottomHeight;
  const cx = width / 2, cy = margin + topHeight + gutter / 2;
  const radius = compact ? 32 : 51;
  const rim = radius + 12;
  const connectors = [];
  const cards = axes.map(({ label, color, mark }, i) => {
    const left = i % 2 === 0, top = i < 2;
    const boxHeight = top ? topHeight : bottomHeight;
    const x = left ? margin : width - margin - boxWidth;
    const y = top ? margin : height - margin - boxHeight;
    const endX = compact ? x + boxWidth / 2 : x + (left ? boxWidth : 0);
    const endY = compact ? y + (top ? boxHeight : 0) : y + boxHeight / 2;
    connectors.push(circuit(cx, cy, rim, endX, endY, color, i, compact));
    return `<g class="axis" transform="translate(${x} ${y})">
      <rect x=".5" y=".5" width="${boxWidth - 1}" height="${boxHeight - 1}" rx="10" fill="#1A2433" stroke="#445268"/>
      <g transform="translate(${indent} 12) scale(.77)" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">${mark}</g>
      <text x="${indent + 26}" y="28" class="heading" fill="${color}">${label}</text>
      <g transform="translate(${indent} ${badgeTop})" color="${color}">${layouts[i].svg}</g>
    </g>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" id="still" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title desc">
  <title id="title">Prince Tiwari’s tech stack</title>
  <desc id="desc">Four separate axes connect Prince to languages, frontend, backend, and machine learning. The full skills directory follows in the profile.</desc>
  <style>
    text { font-family: system-ui, "Segoe UI", sans-serif; }
    .heading { font-size: ${compact ? 14 : 19}px; font-weight: 700; }
    .skill { font-family: ui-monospace, Consolas, "Liberation Mono", monospace; fill: #EDF1F7; }
    .signal, .spark, .arrival { opacity: 0; }
    .signal { stroke-width: 4; stroke-dasharray: 12 120; }
    .spark { stroke-width: 2; stroke-dasharray: 3 129; }
    @media (prefers-reduced-motion: no-preference) {
      .signal, .spark { animation: travel 4.2s var(--delay) linear infinite; }
      .arrival { animation: receive 4.2s var(--delay) linear infinite; }
    }
    svg:target .signal, svg:target .spark, svg:target .arrival { animation: none; }
    @keyframes travel {
      0% { opacity: 0; stroke-dashoffset: 12; }
      12%, 63% { opacity: .95; }
      76%, 100% { opacity: 0; stroke-dashoffset: -100; }
    }
    @keyframes receive { 0%, 63%, 95%, 100% { opacity: 0; } 77% { opacity: .65; } }
  </style>
  <defs>
    <radialGradient id="night"><stop stop-color="#2A3952"/><stop offset="1" stop-color="#121A26"/></radialGradient>
    <clipPath id="face"><circle r="${radius}"/></clipPath>
  </defs>
  <rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="15" fill="url(#night)" stroke="#47556B"/>
  ${connectors.map(c => c.trace).join('\n  ')}
  ${cards.join('\n  ')}
  <g transform="translate(${cx} ${cy})">
    <circle r="${rim}" fill="none" stroke="#627289" stroke-dasharray="1 3"/>
    <circle r="${radius + 6}" fill="#1B2535" stroke="#92A4C2"/>
    <circle r="${radius}" fill="#344561"/>
    <image href="data:image/webp;base64,${portrait}" x="-${radius * 1.12}" y="-${radius * 1.08}" width="${radius * 2.24}" height="${radius * 2.24}" clip-path="url(#face)"/>
    <circle r="${radius}" fill="none" stroke="#D4B5AE"/>
  </g>
  ${connectors.map(c => c.sockets).join('\n  ')}
</svg>
`;
}
