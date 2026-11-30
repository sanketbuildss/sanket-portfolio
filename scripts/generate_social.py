from pathlib import Path
import subprocess

svg = '''<svg xmlns="http://www.w3.org/2000/svg"
width="1200" height="630" viewBox="0 0 1200 630">

<defs>
  <pattern id="grid" width="48" height="48"
    patternUnits="userSpaceOnUse">
    <path d="M48 0H0V48" fill="none"
      stroke="#202024" stroke-width="1"/>
  </pattern>

  <radialGradient id="glow">
    <stop offset="0" stop-color="#c6f85a"
      stop-opacity=".15"/>
    <stop offset="1" stop-color="#09090b"
      stop-opacity="0"/>
  </radialGradient>
</defs>

<rect width="1200" height="630" fill="#09090b"/>
<rect width="1200" height="630" fill="url(#grid)"/>

<circle cx="1030" cy="300" r="330"
  fill="url(#glow)"/>

<g fill="none" stroke="#c6f85a"
  stroke-opacity=".18">
  <circle cx="1030" cy="300" r="110"/>
  <circle cx="1030" cy="300" r="150"/>
  <circle cx="1030" cy="300" r="190"/>
  <circle cx="1030" cy="300" r="230"/>
  <circle cx="1030" cy="300" r="270"/>
</g>

<circle cx="76" cy="74" r="6" fill="#c6f85a"/>

<g font-family="sans-serif">
  <text x="98" y="82" fill="#c6f85a"
    font-size="23" letter-spacing="3">
    DEVELOPER &amp; EDUCATOR
  </text>

  <text x="68" y="245" fill="#fafafa"
    font-size="130" font-weight="900">
    SANKET
  </text>

  <text x="68" y="375" fill="#c6f85a"
    font-size="130" font-weight="900">
    SHARMA.
  </text>

  <text x="72" y="440" fill="#fafafa"
    font-size="30" letter-spacing="4">
    TEACH. BUILD. ANALYZE.
  </text>

  <text x="72" y="490" fill="#a1a1aa"
    font-size="24">
    Programming Educator · Developer · Aspiring Data Analyst
  </text>
</g>

<path d="M72 535H1128" stroke="#333338"/>

<g font-family="monospace" font-size="22">
  <text x="72" y="580" fill="#a1a1aa">
    sanket-sharma.vercel.app
  </text>

  <text x="1128" y="580" fill="#c6f85a"
    text-anchor="end">PORTFOLIO</text>
</g>

</svg>'''

source = Path("scripts/social-preview.svg")
source.write_text(svg)

output = Path("public/images/social-preview.png")
output.parent.mkdir(parents=True, exist_ok=True)

subprocess.run([
    "magick",
    "-background", "#09090b",
    str(source),
    "-resize", "1200x630!",
    "-alpha", "remove",
    "-strip",
    "-depth", "8",
    "-define", "png:compression-level=9",
    "PNG24:" + str(output)
], check=True)

print("SOCIAL IMAGE GENERATED")
print("Location:", output)
print("Size:", output.stat().st_size, "bytes")
