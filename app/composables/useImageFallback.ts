const FALLBACK_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1F2A30"/>
          <stop offset="100%" stop-color="#2B3238"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g)"/>
      <g fill="none" stroke="#2AA9E3" stroke-opacity="0.25" stroke-width="2">
        <path d="M0 400 H800 M0 320 H800 M160 0 V500 M640 0 V500"/>
      </g>
      <g transform="translate(360,205)" fill="none" stroke="#2AA9E3" stroke-width="3">
        <rect x="0" y="15" width="80" height="60" rx="6"/>
        <path d="M12 60 L32 38 L48 52 L60 40 L72 60"/>
        <circle cx="26" cy="30" r="5" fill="#2AA9E3"/>
      </g>
    </svg>`
  );

export function useImageFallback() {
  const onImgError = (event: Event) => {
    const img = event.target as HTMLImageElement | null;
    if (!img || img.dataset.fallbackApplied === "1") return;
    img.dataset.fallbackApplied = "1";
    img.src = FALLBACK_SVG;
  };

  return { onImgError };
}
