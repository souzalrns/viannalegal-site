/** Ilustração editorial com variantes 480/960/1600 (WebP) de /public/design/img. */
const WIDTHS: Record<string, [number, number]> = {
  // [largura, altura] da variante de 960 px (proporção do original)
  "heranca-chave": [960, 640],
  "memoria-familiar": [960, 540],
  "pesquisa-origens": [960, 540],
  "arquivo-historico": [960, 540],
  "genealogia-digital": [960, 540],
  "patrimonio-urbano": [960, 540],
  "patrimonio-rural": [960, 540],
  "pesquisa-juridica": [960, 540],
  "organizacao-processos": [960, 540],
  "materiais-juridicos": [960, 540],
};

export type ImageId = keyof typeof WIDTHS;

export function EditorialImage({
  id,
  alt = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  className,
}: {
  id: ImageId;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const [w, h] = WIDTHS[id];
  const base = `/design/img/${id}`;
  const big = id === "heranca-chave" ? 1600 : 1600;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${base}-960.webp`}
      srcSet={`${base}-480.webp 480w, ${base}-960.webp 960w, ${base}-${big}.webp ${id === "heranca-chave" ? 1536 : 1600}w`}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      className={className}
    />
  );
}
