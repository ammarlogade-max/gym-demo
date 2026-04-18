=====================================================
  IRON CORE FITNESS NERAL – WEBSITE README
  Production-Ready Premium Gym Website
=====================================================

FOLDER STRUCTURE
-----------------
gym-website/
 ├── index.html         → Main website file
 ├── css/
 │    └── style.css     → All styles (dark premium theme)
 ├── js/
 │    └── script.js     → Animations, scroll reveal, navbar
 ├── images/
 │    └── (see image notes below)
 └── README.txt         → This file

------------------------------------------------------
HOW TO RUN THE WEBSITE
------------------------------------------------------

OPTION 1 – Just Open (Quickest)
  1. Open the "gym-website" folder
  2. Double-click "index.html"
  3. It opens in your browser — website is live!

OPTION 2 – VS Code Live Server (Recommended)
  1. Install VS Code: https://code.visualstudio.com
  2. Install "Live Server" extension
  3. Right-click index.html → "Open with Live Server"
  4. Website runs at http://localhost:5500

OPTION 3 – Python Local Server
  1. Open Terminal/CMD in the gym-website folder
  2. Run: python -m http.server 8000
  3. Open: http://localhost:8000 in browser

------------------------------------------------------
HOW TO CHANGE WHATSAPP NUMBER
------------------------------------------------------

1. Open index.html in any text editor (Notepad, VS Code)
2. Press Ctrl+H (Find & Replace)
3. Find:    919876543210
4. Replace: 91XXXXXXXXXX   ← Your 10-digit number with country code

   Example: For +91 99887 77665
   Replace with: 919988777665

   ⚠️  Do NOT include spaces, dashes, or + sign in the number
5. Save the file

------------------------------------------------------
HOW TO CHANGE GYM NAME / CONTENT
------------------------------------------------------

1. Open index.html in a text editor
2. Search for text you want to change (Ctrl+F)
3. Edit directly and save

Common things to update:
  - "Iron Core Fitness Neral"  → Your gym name
  - Phone: +91 98765 43210    → Your phone number
  - Email address             → Your email
  - Address details           → Your location
  - Pricing (₹799, ₹1499, ₹2499) → Your prices
  - Trainer names & specializations
  - Gym timings

------------------------------------------------------
HOW TO REPLACE IMAGES
------------------------------------------------------

The website currently uses Unsplash image links (free).
They load automatically from the internet.

TO USE YOUR OWN IMAGES:
  1. Save your images into the "images/" folder
     Example: images/gym-hero.jpg
              images/trainer-rahul.jpg

  2. In index.html, find the <img> tag you want to replace
     Example:
     <img src="https://images.unsplash.com/..." />

  3. Replace the src URL with your image path:
     <img src="images/gym-hero.jpg" />

RECOMMENDED IMAGE SIZES:
  - Hero background: 1600×900px (landscape)
  - Trainer photos:  400×500px (portrait)
  - Transformation:  300×400px (portrait)
  - About section:   700×500px (landscape)

------------------------------------------------------
HOW TO UPDATE GOOGLE MAPS LOCATION
------------------------------------------------------

1. Go to https://maps.google.com
2. Search for your exact address
3. Click "Share" → "Embed a map"
4. Copy the <iframe> src URL
5. In index.html, find the <iframe> in the Contact section
6. Replace the src="..." value with your new URL

------------------------------------------------------
HOW TO ZIP THE FOLDER
------------------------------------------------------

WINDOWS:
  1. Right-click the "gym-website" folder
  2. Click "Send to" → "Compressed (zipped) folder"
  3. Done! gym-website.zip is created

MAC:
  1. Right-click the "gym-website" folder
  2. Click "Compress 'gym-website'"
  3. Done! gym-website.zip is created

LINUX / TERMINAL:
  1. Open Terminal in the parent folder
  2. Run: zip -r gym-website.zip gym-website/
  3. Done!

------------------------------------------------------
WEBSITE FEATURES INCLUDED
------------------------------------------------------

✅ Fixed sticky navbar with scroll effect
✅ Full-screen hero with gym background + overlay
✅ Hero stat counters (animated)
✅ About section with gym info + timings
✅ "Why Choose Us" – 6 feature cards with hover glow
✅ 3 Membership plan cards (Basic / Standard / Premium)
✅ Trainer section with hover overlay + WhatsApp booking
✅ Transformation before/after gallery
✅ Testimonials section – 3 real reviews
✅ Contact section with Google Maps embed
✅ Floating WhatsApp button (always visible)
✅ Sticky bottom CTA bar on mobile
✅ Smooth scroll reveal animations
✅ Fully responsive – Mobile, Tablet, Desktop
✅ Dark premium theme (black + neon green)
✅ Google Fonts: Barlow Condensed + Poppins

------------------------------------------------------
TECH STACK
------------------------------------------------------

  Language:   Pure HTML5, CSS3, Vanilla JavaScript
  Fonts:      Google Fonts (Barlow Condensed, Poppins)
  Images:     Unsplash (free, no attribution required)
  Maps:       Google Maps Embed API (free)
  No frameworks, no dependencies, no npm needed.

------------------------------------------------------
CUSTOMIZATION TIPS
------------------------------------------------------

CHANGE NEON COLOR:
  In css/style.css, find:
    --neon: #b5f23d;
  Change to any color, e.g.:
    --neon: #00e5ff;   ← neon blue
    --neon: #ff3d71;   ← neon red/pink
    --neon: #ffda29;   ← gold

CHANGE FONT:
  In index.html <head>, replace the Google Fonts link
  In css/style.css, update --font-display and --font-body

ADD MORE PLANS / SECTIONS:
  Copy any card HTML block and paste below it
  CSS classes handle all styling automatically

------------------------------------------------------
SUPPORT
------------------------------------------------------

Built for: Iron Core Fitness Neral
Website type: Local business gym website
Design: Dark premium (₹10,000+ quality)
Responsive: Yes – Mobile first

For questions, modifications, or a custom version,
contact your developer.

=====================================================
  🏋️ IRON CORE FITNESS – CRUSH YOUR GOALS 💪
=====================================================
