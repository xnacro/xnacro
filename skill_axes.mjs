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

export function skillAxes(compact, portrait) {
  const width = compact ? 360 : 896;
  const margin = compact ? 10 : 20;
  const boxWidth = compact ? 165 : 303;
  const indent = compact ? 9 : 16;
  const badgeTop = compact ? 42 : 46;
  const layouts = axes.map(axis => layoutBadges(axis.skills, boxWidth - 2 * indent, compact));
  const rowHeight = start => badgeTop + Math.max(layouts[start].height, layouts[start + 1].height) + indent;
  const topHeight = rowHeight(0), bottomHeight = rowHeight(2);
  const gutter = compact ? 86 : 22;
  const height = 2 * margin + topHeight + gutter + bottomHeight;
  const cx = width / 2, cy = margin + topHeight + gutter / 2;
  const radius = compact ? 28 : 51;
  const connectors = [];
  const cards = axes.map(({ label, color, mark }, i) => {
    const left = i % 2 === 0, top = i < 2;
    const boxHeight = top ? topHeight : bottomHeight;
    const x = left ? margin : width - margin - boxWidth;
    const y = top ? margin : height - margin - boxHeight;
    const endX = compact ? x + boxWidth / 2 : x + (left ? boxWidth : 0);
    const endY = compact ? y + (top ? boxHeight : 0) : y + boxHeight / 2;
    const path = `M${cx} ${cy} L${endX} ${endY}`;
    connectors.push(`<g fill="none" stroke="${color}">
      <path d="${path}" stroke-opacity=".5" stroke-width="1.5"/>
      <path class="signal" d="${path}" pathLength="100" style="animation-delay:${i * -.9}s"/>
    </g>`);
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
    .signal { opacity: 0; stroke-width: 3; stroke-linecap: round; stroke-dasharray: 7 114; }
    @media (prefers-reduced-motion: no-preference) { .signal { animation: travel 5s ease-in-out infinite; } }
    svg:target .signal { animation: none; }
    @keyframes travel {
      0% { opacity: 0; stroke-dashoffset: 8; }
      16%, 66% { opacity: .9; }
      85%, 100% { opacity: 0; stroke-dashoffset: -100; }
    }
  </style>
  <defs>
    <radialGradient id="night"><stop stop-color="#2A3952"/><stop offset="1" stop-color="#121A26"/></radialGradient>
    <clipPath id="face"><circle r="${radius}"/></clipPath>
  </defs>
  <rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="15" fill="url(#night)" stroke="#47556B"/>
  ${connectors.join('\n  ')}
  ${cards.join('\n  ')}
  <g transform="translate(${cx} ${cy})">
    <circle r="${radius + 6}" fill="#1B2535" stroke="#92A4C2"/>
    <circle r="${radius}" fill="#344561"/>
    <image href="data:image/webp;base64,${portrait}" x="-${radius * 1.12}" y="-${radius * 1.08}" width="${radius * 2.24}" height="${radius * 2.24}" clip-path="url(#face)"/>
    <circle r="${radius}" fill="none" stroke="#D4B5AE"/>
  </g>
</svg>
`;
}
