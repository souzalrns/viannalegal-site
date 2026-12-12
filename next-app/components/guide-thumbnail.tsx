"use client";

const book = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="100" viewBox="0 0 160 100">
  <rect width="160" height="100" fill="#0F2D23"/>
  <g transform="translate(56 26)" fill="none" stroke="#C3A46A" stroke-width="2" stroke-linejoin="round">
    <path d="M24 13Q16 8 4 10V36Q16 34 24 39Q32 34 44 36V10Q32 8 24 13V39M10 17Q15 16 19 18M10 23Q15 22 19 24M29 18Q33 16 38 17M29 24Q33 22 38 23"/>
  </g>
</svg>`;
const fallback = "data:image/svg+xml," + encodeURIComponent(book);

function checkImage(img: HTMLImageElement | null) {
  // A falha também pode acontecer antes da hidratação.
  if (img?.complete && !img.naturalWidth && img.src !== fallback) {
    img.src = fallback;
  }
}

export function GuideThumbnail({ image, width, height }: { image: string; width?: number; height?: number }) {
  return (
    <img
      ref={checkImage}
      src={`/design/mockup/${image}.webp`}
      alt=""
      width={width}
      height={height}
      loading="eager"
      fetchPriority="low"
      onError={(event) => checkImage(event.currentTarget)}
    />
  );
}
