const bundledImages = import.meta.glob<string>('../assets/images/*.{jpg,jpeg,png,webp,svg}', {
  eager: true,
  import: 'default',
  query: '?url'
});

export function resolveImageSrc(src: string): string {
  if (!src) return '/demaq-logo.svg';
  if (!src.startsWith('/src/assets/images/')) return src;

  const fileName = src.split('/').pop();
  const bundledImage = Object.entries(bundledImages).find(([path]) => path.endsWith(`/${fileName}`))?.[1];
  return bundledImage ?? '/demaq-logo.svg';
}
