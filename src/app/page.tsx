"use client";

import { useEffect, useRef, useState } from "react";

type LoadingState = "loading" | "ready" | "error";

export default function Home() {
  const [loadingState, setLoadingState] = useState<LoadingState>("loading");
  const [generatedHtml, setGeneratedHtml] = useState<string>("");
  const [theme, setTheme] = useState<string>("");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    generateWebsite();
  }, []);

  const generateWebsite = async () => {
    setLoadingState("loading");
    setError("");

    try {
      const response = await fetch("/api/generate-website");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate website");
      }

      setGeneratedHtml(data.html);
      setTheme(data.theme);
      setLoadingState("ready");
    } catch (err: any) {
      setError(err.message || "Something went wrong");
      setLoadingState("error");
    }
  };

  return (
    <main className="h-screen flex flex-col overflow-hidden bg-[#F5F0E8]">
      {/* Brutalist Header */}
      <header
        className="flex-shrink-0 flex items-center justify-between pl-6 border-b-4 border-black bg-[#F5F0E8] z-10"
        style={{ minHeight: "56px", paddingRight: "48px" }}
      >
        <div className="flex items-center gap-0">
          <div className="w-2 h-14 bg-black mr-4" />
          <h1 className="text-lg font-black uppercase tracking-widest text-black">
            AI IMAGE ANALYZER
          </h1>
        </div>
        {theme && (
          <span className="text-xs font-mono uppercase tracking-widest text-black/50 border border-black/20 px-2 py-1">
            {theme}
          </span>
        )}
      </header>

      {/* Main Content */}
      <div className="flex-1 relative min-h-0">
        {loadingState === "loading" && <LoadingScreen />}
        {loadingState === "error" && (
          <ErrorScreen error={error} onRetry={generateWebsite} />
        )}
        {loadingState === "ready" && generatedHtml && (
          <GeneratedWebsite html={generatedHtml} />
        )}
      </div>
    </main>
  );
}

function LoadingScreen() {
  return (
    <div className="absolute inset-0 bg-[#F5F0E8] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(black 1px, transparent 1px), linear-gradient(90deg, black 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div className="relative z-10 flex flex-col items-start">
        <div className="border-[6px] border-black bg-[#F5F0E8] px-16 py-12 shadow-[12px_12px_0px_0px_#000]">
          <p className="text-sm font-mono uppercase tracking-[0.3em] text-black/50 mb-4">
            STATUS
          </p>
          <h2 className="text-8xl font-black uppercase leading-none text-black">
            GENERATING
          </h2>
          <div className="mt-8 flex gap-4">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-2 bg-black"
                style={{
                  width: `${(i + 1) * 20}px`,
                  opacity: 0.15 + i * 0.2,
                  animation: `pulse 1.2s ease-in-out ${i * 0.15}s infinite`,
                }}
              />
            ))}
          </div>
          <p className="mt-6 text-sm font-mono uppercase tracking-[0.25em] text-black/50">
            AI IS DESIGNING YOUR INTERFACE
          </p>
        </div>
        <div className="mt-0 w-full bg-black px-6 py-3 flex justify-between items-center">
          <span className="text-xs font-mono uppercase tracking-widest text-[#F5F0E8]/60">
            GEMINI 3.1 FLASH LITE
          </span>
          <span className="text-xs font-mono uppercase tracking-widest text-[#F5F0E8]/60">
            INTERACTIONS API
          </span>
        </div>
      </div>
      <div className="absolute top-0 left-0 w-20 h-20 border-r-[6px] border-b-[6px] border-black" />
      <div className="absolute top-0 right-0 w-20 h-20 border-l-[6px] border-b-[6px] border-black" />
      <div className="absolute bottom-0 left-0 w-20 h-20 border-r-[6px] border-t-[6px] border-black" />
      <div className="absolute bottom-0 right-0 w-20 h-20 border-l-[6px] border-t-[6px] border-black" />
    </div>
  );
}

function ErrorScreen({
  error,
  onRetry,
}: {
  error: string;
  onRetry: () => void;
}) {
  return (
    <div className="absolute inset-0 bg-[#F5F0E8] flex items-center justify-center">
      <div className="border-4 border-black bg-[#F5F0E8] px-10 py-8 shadow-[8px_8px_0px_0px_#000] max-w-lg w-full mx-8">
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-black/50 mb-3">
          ERROR
        </p>
        <h2 className="text-4xl font-black uppercase leading-none text-black mb-4">
          FAILED
        </h2>
        <div className="h-px bg-black mb-4" />
        <p className="font-mono text-sm text-black/70 mb-8">{error}</p>
        <button
          onClick={onRetry}
          className="w-full py-3 bg-black text-[#F5F0E8] font-black uppercase tracking-widest text-sm hover:bg-[#F5F0E8] hover:text-black border-2 border-black transition-none"
        >
          RETRY
        </button>
      </div>
    </div>
  );
}

function GeneratedWebsite({ html }: { html: string }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const sendImageToIframe = (dataUrl: string) => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: "PARENT_DROP_IMAGE", dataUrl },
      "*"
    );
  };

  useEffect(() => {
    const iframe = iframeRef.current;

    // Disable iframe pointer-events during drag so the parent can intercept drops.
    const disableIframe = () => {
      if (iframe) iframe.style.pointerEvents = "none";
      setIsDraggingOver(true);
    };

    const enableIframe = () => {
      if (iframe) iframe.style.pointerEvents = "";
      setIsDraggingOver(false);
    };

    const onDragEnter = (e: DragEvent) => {
      e.preventDefault();
      disableIframe();
    };

    const onDragOver = (e: DragEvent) => {
      e.preventDefault();
    };

    const onDragLeave = (e: DragEvent) => {
      if (e.clientX === 0 && e.clientY === 0) enableIframe();
    };

    const onDrop = async (e: DragEvent) => {
      e.preventDefault();
      enableIframe();

      // File dragged from filesystem
      if (e.dataTransfer && e.dataTransfer.files.length > 0) {
        const file = e.dataTransfer.files[0];
        if (!file.type.startsWith("image/")) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          if (ev.target?.result) sendImageToIframe(ev.target.result as string);
        };
        reader.readAsDataURL(file);
        return;
      }

      // Image URL dragged from a web page — proxy to avoid CORS
      const url =
        e.dataTransfer?.getData("text/uri-list") ||
        e.dataTransfer?.getData("text/plain");

      if (url && /^https?:\/\//i.test(url)) {
        try {
          const res = await fetch("/api/proxy-image", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ url }),
          });
          const data = await res.json();
          if (data.dataUrl) sendImageToIframe(data.dataUrl);
        } catch (err) {
          console.error("Failed to proxy image:", err);
        }
      }
    };

    const onDragEnd = () => enableIframe();

    document.addEventListener("dragenter", onDragEnter);
    document.addEventListener("dragover", onDragOver);
    document.addEventListener("dragleave", onDragLeave);
    document.addEventListener("drop", onDrop);
    document.addEventListener("dragend", onDragEnd);

    return () => {
      document.removeEventListener("dragenter", onDragEnter);
      document.removeEventListener("dragover", onDragOver);
      document.removeEventListener("dragleave", onDragLeave);
      document.removeEventListener("drop", onDrop);
      document.removeEventListener("dragend", onDragEnd);
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <iframe
        ref={iframeRef}
        srcDoc={html}
        className="w-full h-full border-0"
        sandbox="allow-scripts allow-forms allow-same-origin"
        title="Generated Image Analyzer"
        scrolling="yes"
      />
      {/* Visual drag-over indicator */}
      {isDraggingOver && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            border: "3px dashed rgba(99,102,241,0.8)",
            background: "rgba(99,102,241,0.08)",
            zIndex: 10,
          }}
        />
      )}
    </div>
  );
}
