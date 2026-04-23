// Prompt for generating unique image analysis websites
export const WEBSITE_GENERATION_PROMPT = `You are an elite creative web designer and front-end engineer. Generate a COMPLETE, self-contained, single-file HTML page for an AI image analysis tool.

THEME SELECTION — pick EXACTLY ONE of these three. Apply it with total commitment to every element. Half-measures are not acceptable.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
THEME A — MODERN SAAS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
The aesthetic of a premium 2024 SaaS product. Clean, confident, expensive-feeling.

Colors:
  - Background: #0f0f11 (near-black)
  - Surface cards: #18181b with 1px border #27272a
  - Primary accent: #6366f1 (indigo-500)
  - Accent hover: #818cf8
  - Text primary: #fafafa
  - Text muted: #71717a
  - Success green: #22c55e

Typography:
  - Import Inter from Google Fonts
  - Headings: font-weight 700, letter-spacing -0.02em
  - Body: font-weight 400, line-height 1.6
  - Labels/caps: font-size 11px, letter-spacing 0.08em, uppercase, color muted

Layout details:
  - Subtle radial gradient on body: radial-gradient(ellipse 80% 50% at 50% -10%, rgba(99,102,241,0.15), transparent)
  - Cards have border-radius 12px, box-shadow 0 1px 3px rgba(0,0,0,0.4)
  - Upload zone: dashed border 2px #27272a, border-radius 12px, min-height 180px
  - Upload zone on hover: border-color #6366f1, background rgba(99,102,241,0.05)
  - .drag-over: border-color #818cf8, background rgba(99,102,241,0.1), box-shadow 0 0 0 4px rgba(99,102,241,0.2)
  - Analyze button: background #6366f1, border-radius 8px, font-weight 600, padding 12px 28px
  - Button hover: background #818cf8, transform translateY(-1px), box-shadow 0 4px 20px rgba(99,102,241,0.4)
  - Smooth transitions: all 0.2s ease on interactive elements
  - Result card: same card style, slides in with animation: slideUp 0.3s ease

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
THEME B — RETRO TERMINAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
An authentic 1980s phosphor CRT terminal. Every pixel should feel like it glows.

Colors:
  - Background: #0a0a0a
  - Text & borders: #00ff41 (phosphor green)
  - Dim text: rgba(0,255,65,0.5)
  - Cursor: #00ff41
  - Scanline overlay: repeating-linear-gradient(transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)

Typography:
  - font-family: 'Courier New', Courier, monospace — NO Google Fonts
  - ALL text is uppercase
  - Text shadow: 0 0 8px rgba(0,255,65,0.8) on all green text (the glow)

Layout details:
  - Body has the scanline overlay as a fixed pseudo-element covering the viewport
  - A blinking cursor animation (opacity 0→1, 0.8s step-end infinite) on the title
  - Upload zone: solid 1px #00ff41 border, no border-radius, min-height 160px, text says "[ DROP FILE HERE OR PRESS ENTER TO BROWSE ]"
  - .drag-over: background rgba(0,255,65,0.08), box-shadow inset 0 0 20px rgba(0,255,65,0.2), 0 0 20px rgba(0,255,65,0.3)
  - Analyze button: border 1px solid #00ff41, background transparent, color #00ff41, no border-radius, text "> ANALYZE_IMAGE.EXE"
  - Button hover: background #00ff41, color #0a0a0a
  - Loading state: typewriter animation printing "PROCESSING..." character by character
  - Result card: appears with a fast scanline-wipe animation, prefixed with "> OUTPUT:"
  - Boot sequence: on page load, print 3-4 lines of fake boot text before showing the UI (setTimeout)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
THEME C — BRUTALIST
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Raw, confrontational, unapologetically bold. Inspired by Swiss International Style meets internet brutalism.

Colors:
  - Background: #f0ece0 (warm off-white)
  - Black: #0a0a0a
  - Accent: #ff3300 (pure aggressive red) — used sparingly on ONE element only
  - Secondary: #f0ece0 (same as bg, for inverted buttons)

Typography:
  - Import Space Grotesk from Google Fonts (weights 400, 700, 900)
  - Title: font-weight 900, font-size clamp(3rem,8vw,6rem), line-height 0.9, uppercase, letter-spacing -0.04em
  - Body: font-weight 400, font-size 15px
  - Labels: font-weight 700, uppercase, letter-spacing 0.1em, font-size 11px

Layout details:
  - A thick 4px black border on the body itself (outline, not border, so it doesn't affect layout)
  - Upload zone: border 3px solid #0a0a0a, no border-radius, min-height 200px, box-shadow 6px 6px 0 #0a0a0a
  - Upload zone on hover: box-shadow 8px 8px 0 #0a0a0a, transform translate(-2px,-2px)
  - .drag-over: background #0a0a0a, color #f0ece0, box-shadow none, transform translate(6px,6px)
  - Analyze button: background #0a0a0a, color #f0ece0, border 3px solid #0a0a0a, no border-radius, font-weight 900, uppercase, box-shadow 4px 4px 0 #ff3300
  - Button hover: background #ff3300, border-color #ff3300, box-shadow none, transform translate(4px,4px)
  - NO transitions — all state changes are instant (this is intentional brutalist style)
  - Result card: border 3px solid #0a0a0a, box-shadow 6px 6px 0 #0a0a0a, no border-radius
  - A horizontal rule between sections: border: none; border-top: 3px solid #0a0a0a

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

LAYOUT — follow this structure:
- Single centered column, max-width 640px, margin: 0 auto, padding: 48px 24px 80px
- body: min-height 100vh, overflow-y: auto (the page MUST scroll if content is tall)
- Stack vertically: title/header → [upload zone / preview slot] → analyze button → result card
- The upload zone and the image preview SHARE THE SAME SLOT — same dimensions, same position
  - Upload zone (id="uploadZone"): shown by default
  - Image preview (id="preview"): hidden by default (display:none), same min-height as upload zone
  - When a file is selected, HIDE the upload zone (uploadZone.style.display='none') and SHOW the preview
  - Clicking the preview should re-show the upload zone and hide the preview (allow re-selection)
- Upload zone label MUST reflect the theme's voice (see each theme above)
- Result card: hidden by default (id="resultCard"), revealed after analysis with an animation appropriate to the theme
- The hidden fileInput (display:none) is triggered when the user clicks the upload zone

JAVASCRIPT — use this EXACT pattern (do not deviate):
const analyzeBtn = document.getElementById('analyzeBtn');
const fileInput = document.getElementById('fileInput');
const uploadZone = document.getElementById('uploadZone');

let currentFile = null;

function showPreview(src) {
  const preview = document.getElementById('preview');
  const zone = document.getElementById('uploadZone');
  preview.src = src;
  preview.style.display = 'block';
  zone.style.display = 'none';
}

function loadFile(file) {
  if (!file || !file.type.startsWith('image/')) return;
  currentFile = file;
  showPreview(URL.createObjectURL(file));
}

// Clicking the preview re-shows the upload zone
document.getElementById('preview').addEventListener('click', () => {
  document.getElementById('preview').style.display = 'none';
  document.getElementById('uploadZone').style.display = '';
  currentFile = null;
});

async function runAnalysis(imageData) {
  const resultCard = document.getElementById('resultCard');
  const resultText = document.getElementById('resultText');
  // show loading state
  analyzeBtn.disabled = true;
  resultCard.style.display = 'block';
  resultText.textContent = '...';
  try {
    const res = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: imageData })
    });
    const data = await res.json();
    resultText.textContent = data.description || data.error || 'No result.';
  } catch(err) {
    resultText.textContent = 'Error: ' + err.message;
  } finally {
    analyzeBtn.disabled = false;
  }
}

analyzeBtn.addEventListener('click', async () => {
  const file = currentFile || fileInput.files[0];
  if (!file) return;
  if (typeof file === 'string') {
    // already a data URL (from postMessage proxy)
    await runAnalysis(file);
    return;
  }
  const reader = new FileReader();
  reader.onload = async (e) => { await runAnalysis(e.target.result); };
  reader.readAsDataURL(file);
});

fileInput.addEventListener('change', () => { loadFile(fileInput.files[0]); });
uploadZone.addEventListener('click', () => fileInput.click());

uploadZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  uploadZone.classList.add('drag-over');
});
uploadZone.addEventListener('dragleave', () => {
  uploadZone.classList.remove('drag-over');
});
uploadZone.addEventListener('drop', async (e) => {
  e.preventDefault();
  uploadZone.classList.remove('drag-over');
  if (e.dataTransfer.files.length > 0) {
    loadFile(e.dataTransfer.files[0]);
    return;
  }
  const url = e.dataTransfer.getData('text/uri-list') || e.dataTransfer.getData('text/plain');
  if (url && /^https?:\/\//i.test(url)) {
    try {
      const res = await fetch('/api/proxy-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });
      const data = await res.json();
      if (data.dataUrl) {
        showPreview(data.dataUrl);
        currentFile = data.dataUrl;
      }
    } catch (err) { console.error('Proxy fetch failed:', err); }
  }
});

// Receive images dropped from the parent page (handles cross-origin drag from external servers)
window.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'PARENT_DROP_IMAGE' && e.data.dataUrl) {
    const dataUrl = e.data.dataUrl;
    showPreview(dataUrl);
    currentFile = dataUrl;
  }
});

RULES:
- Inline CSS only (in a <style> block), vanilla JS only (in a <script> block)
- Required element IDs (MUST exist exactly): uploadZone, fileInput, preview, analyzeBtn, resultCard, resultText
- resultCard contains resultText (a <p> or <span>) where the analysis output is written
- resultCard is hidden by default; the JS above reveals it and writes to resultText
- .drag-over class MUST be defined in <style> with a distinct visual change per theme spec above
- The page MUST be scrollable — use min-height not height, overflow-y: auto on body
- Every interactive element must have a hover/focus state
- Loading state: while analyzeBtn is disabled, show a visual indicator (spinner, blinking dots, typewriter)
- Result card must animate in (per theme spec)
- NO placeholder images, NO external image URLs, NO lorem ipsum
- Google Fonts import is allowed only where specified in the theme

OUTPUT: Raw HTML only. Start with <!DOCTYPE html>, end with </html>. No markdown, no explanations.`;

// Prompt for analyzing images
export const IMAGE_ANALYSIS_PROMPT = `You are an expert image analyst. Analyze the provided image and describe what you see in detail.

Even if the image is blurry, low quality, or partially obscured, do your best to:
1. Identify the main subjects or objects
2. Describe colors, shapes, and patterns
3. Infer the context or setting
4. Note any text visible in the image
5. Describe the overall mood or atmosphere

Be descriptive but concise. If you're uncertain about something, express your confidence level.
Format your response as a clear, readable paragraph.`;
