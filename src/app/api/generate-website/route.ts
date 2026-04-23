import { GoogleGenAI } from "@google/genai";
import { WEBSITE_GENERATION_PROMPT } from "@/lib/prompts";
import { NextRequest, NextResponse } from "next/server";

const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function GET(req: NextRequest) {
  try {
    const themes = [
      "modern SaaS",
      "retro terminal",
      "brutalist",
    ];
    const randomTheme = themes[Math.floor(Math.random() * themes.length)];

    const interaction = await client.interactions.create({
      model: "gemini-3.1-flash-lite-preview",
      system_instruction: WEBSITE_GENERATION_PROMPT,
      input: `MANDATORY THEME: ${randomTheme}. Generate a unique, visually stunning design following the ${randomTheme} aesthetic.`,
    });

    // Extract HTML from outputs
    const textOutput = (interaction.outputs?.find((o: any) => o.text) as any)?.text;

    if (!textOutput) {
      return NextResponse.json(
        { error: "Failed to generate website" },
        { status: 500 }
      );
    }

    // Clean up the response - extract just the HTML
    let html = textOutput;

    // Remove markdown code blocks if present
    const htmlMatch = html.match(/```html\s*([\s\S]*?)```/);
    if (htmlMatch) {
      html = htmlMatch[1];
    } else {
      // Try to extract from <!DOCTYPE to </html>
      const docMatch = html.match(/(<!DOCTYPE[\s\S]*<\/html>)/i);
      if (docMatch) {
        html = docMatch[1];
      }
    }

    html = html.trim();

    // Inject a <base> tag so that relative fetch() calls inside the sandboxed
    // srcDoc iframe resolve to the Next.js origin (e.g. http://localhost:3000)
    // instead of the null origin that srcDoc iframes get by default.
    const origin = req.nextUrl.origin;
    const baseTag = `<base href="${origin}">`;
    html = html.replace(/<head([^>]*)>/i, `<head$1>\n  ${baseTag}`);

    // Inject a guaranteed-working script right before </body>.
    // The AI handles HTML structure and CSS theming.
    // This script owns all JS behavior: file loading, preview, postMessage, and analyze.
    const injectedScript = `
<script>
(function() {
  function init() {
    var analyzeBtn = document.getElementById('analyzeBtn');
    var fileInput  = document.getElementById('fileInput');
    var uploadZone = document.getElementById('uploadZone');
    var preview    = document.getElementById('preview');
    var resultCard = document.getElementById('resultCard');
    var resultText = document.getElementById('resultText');

    if (!analyzeBtn || !fileInput || !preview) return;

    var currentFile = null;

    function showPreview(src) {
      preview.src = src;
      preview.style.display = 'block';
      if (uploadZone) uploadZone.style.display = 'none';
    }

    function loadFile(file) {
      if (!file || !file.type.startsWith('image/')) return;
      currentFile = file;
      showPreview(URL.createObjectURL(file));
    }

    // Clicking preview re-shows upload zone
    preview.addEventListener('click', function() {
      preview.style.display = 'none';
      if (uploadZone) uploadZone.style.display = '';
      currentFile = null;
    });

    // NOTE: We do NOT add a click listener on uploadZone here.
    // The AI's HTML handles click-to-upload (usually via a <label for="fileInput">).
    // Adding one here would cause a double file-picker prompt.

    // File input change
    fileInput.addEventListener('change', function() { loadFile(fileInput.files[0]); });

    // Drag-and-drop on upload zone (filesystem files only — web URLs handled by parent)
    if (uploadZone) {
      uploadZone.addEventListener('dragover', function(e) {
        e.preventDefault(); uploadZone.classList.add('drag-over');
      });
      uploadZone.addEventListener('dragleave', function() {
        uploadZone.classList.remove('drag-over');
      });
      uploadZone.addEventListener('drop', function(e) {
        e.preventDefault(); uploadZone.classList.remove('drag-over');
        if (e.dataTransfer.files.length > 0) { loadFile(e.dataTransfer.files[0]); }
      });
    }

    // postMessage from parent page (cross-origin drags proxied server-side)
    window.addEventListener('message', function(e) {
      if (e.data && e.data.type === 'PARENT_DROP_IMAGE' && e.data.dataUrl) {
        showPreview(e.data.dataUrl);
        currentFile = e.data.dataUrl;
      }
    });

    // Analysis
    async function runAnalysis(imageData) {
      if (resultCard) resultCard.style.display = 'block';
      if (resultText) resultText.textContent = 'Analyzing\u2026';
      analyzeBtn.disabled = true;
      try {
        var res = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image: imageData })
        });
        var data = await res.json();
        if (resultText) resultText.textContent = data.description || data.error || 'No result.';
      } catch(err) {
        if (resultText) resultText.textContent = 'Error: ' + err.message;
      } finally {
        analyzeBtn.disabled = false;
      }
    }

    // Clone button to strip any AI-attached fake listeners
    var newBtn = analyzeBtn.cloneNode(true);
    analyzeBtn.parentNode.replaceChild(newBtn, analyzeBtn);
    analyzeBtn = newBtn;

    analyzeBtn.addEventListener('click', async function() {
      var file = currentFile || fileInput.files[0];
      if (!file) return;
      if (typeof file === 'string') { await runAnalysis(file); return; }
      var reader = new FileReader();
      reader.onload = async function(ev) { await runAnalysis(ev.target.result); };
      reader.readAsDataURL(file);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
</script>`;

    html = html.replace(/<\/body>/i, injectedScript + '\n</body>');

    return NextResponse.json({
      html,
      theme: randomTheme,
    });
  } catch (error: any) {
    console.error("Website generation error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate website" },
      { status: 500 }
    );
  }
}
