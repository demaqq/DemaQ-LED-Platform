const bundledImages = import.meta.glob<string>('../assets/images/*.{jpg,jpeg,png,webp,svg}', {
  eager: true,
  import: 'default',
  query: '?url'
});

const stripExtension = (fileName: string) => fileName.replace(/\.[a-z0-9]+$/i, '');

const imagesByName = new Map<string, string>();
const imagesByStem = new Map<string, string>();
for (const [path, url] of Object.entries(bundledImages)) {
  const fileName = path.split('/').pop() ?? path;
  imagesByName.set(fileName, url);
  imagesByStem.set(stripExtension(fileName), url);
}

/**
 * Maps a stored `/src/assets/images/<file>` reference to its fingerprinted bundle URL.
 * Falls back to the same file stem with another extension (older records used .jpg before
 * the assets were converted to .webp), then to the brand logo.
 */
export function resolveImageSrc(src: string): string {
  if (!src) return '/demaq-logo.svg';
  if (!src.startsWith('/src/assets/images/')) return src;

  const fileName = src.split('/').pop() ?? '';
  return imagesByName.get(fileName) ?? imagesByStem.get(stripExtension(fileName)) ?? '/demaq-logo.svg';
}
