from pathlib import Path
from html import escape
import json
import re
import sys
from urllib.parse import urlparse

url = (
    sys.argv[1] if len(sys.argv) > 1
    else "https://sanket-sharma.vercel.app"
).rstrip("/") + "/"

parsed = urlparse(url)

if parsed.scheme != "https" or not parsed.netloc:
    raise SystemExit("Enter a valid HTTPS website URL.")

name = "Sanket Sharma"

title = (
    "Sanket Sharma | Programming Educator & Developer"
)

description = (
    "Explore Sanket Sharma's portfolio, a programming "
    "educator and aspiring data analyst based in Kota, "
    "Rajasthan. Discover technical skills, experience "
    "and projects including KHARCHIQ."
)

person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": url + "#person",
    "name": name,
    "url": url,
    "jobTitle": "Programming Educator",
    "description": description,
    "workLocation": {
        "@type": "Place",
        "name": "Kota, Rajasthan, India"
    },
    "worksFor": {
        "@type": "Organization",
        "name": "Samyak Computer Classes"
    },
    "sameAs": [
        "https://github.com/sanketbuildss"
    ],
    "knowsAbout": [
        "Python",
        "C Programming",
        "C++",
        "Data Analysis",
        "SQL",
        "React",
        "TypeScript",
        "Firebase",
        "Web Development"
    ]
}

website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": url + "#website",
    "name": "Sanket Sharma",
    "url": url,
    "inLanguage": "en-IN",
    "publisher": {
        "@id": url + "#person"
    }
}

profile_page = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": url + "#profile",
    "url": url,
    "name": title,
    "mainEntity": {
        "@id": url + "#person"
    },
    "isPartOf": {
        "@id": url + "#website"
    }
}

tags = f"""
    <!-- SEO START -->
    <title>{escape(title)}</title>
    <meta name="description" content="{escape(description, quote=True)}" />
    <meta name="author" content="Sanket Sharma" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="{escape(url, quote=True)}" />

    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Sanket Sharma" />
    <meta property="og:title" content="{escape(title, quote=True)}" />
    <meta property="og:description" content="{escape(description, quote=True)}" />
    <meta property="og:url" content="{escape(url, quote=True)}" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:image" content="{escape(url, quote=True)}images/social-preview.png" />
    <meta property="og:image:secure_url" content="{escape(url, quote=True)}images/social-preview.png" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Sanket Sharma - Developer and Programming Educator" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="{escape(url, quote=True)}images/social-preview.png" />
    <meta name="twitter:image:alt" content="Sanket Sharma Portfolio" />
    <meta name="twitter:title" content="{escape(title, quote=True)}" />
    <meta name="twitter:description" content="{escape(description, quote=True)}" />

    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />

    <script type="application/ld+json">
    {json.dumps(person, indent=2)}
    </script>

    <script type="application/ld+json">
    {json.dumps(website, indent=2)}
    </script>
    <script type="application/ld+json">
    {json.dumps(profile_page, indent=2)}
    </script>
    <!-- SEO END -->
"""

p = Path("index.html")
s = p.read_text()

s = re.sub(
    r'<!-- SEO START -->[\s\S]*?<!-- SEO END -->',
    '',
    s
)

s = re.sub(
    r'<title>[\s\S]*?</title>',
    '',
    s,
    flags=re.I
)

s = re.sub(
    r'<link\b[^>]*rel=["\'](?:shortcut )?icon["\'][^>]*>',
    '',
    s,
    flags=re.I
)

s = s.replace("</head>", tags + "\n  </head>")

p.write_text(s)

Path("public/robots.txt").write_text(
    f"User-agent: *\nAllow: /\n\n"
    f"Sitemap: {url}sitemap.xml\n"
)

Path("public/sitemap.xml").write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n'
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    '  <url>\n'
    f'    <loc>{escape(url)}</loc>\n'
    '  </url>\n'
    '</urlset>\n'
)

Path("public/favicon.svg").write_text(
    """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <rect width="64" height="64" rx="14" fill="#09090b"/>
    <text x="32" y="45" text-anchor="middle"
      font-family="Arial,sans-serif"
      font-size="40" font-weight="bold"
      fill="#c6f85a">S.</text>
    </svg>"""
)

print("SEO configuration generated successfully.")
print("Canonical URL:", url)
print("Sitemap and robots.txt created.")
