export const FRAME_COUNT = 120;

export function getFramePath(index: number, variant: 'desktop' | 'mobile' = 'desktop'): string {
  const padded = String(index).padStart(3, '0');
  return `/frames/${variant}/frame_${padded}.webp`;
}

export interface PreloadResult {
  images: (HTMLImageElement | null)[];
  loadedCount: number;
  failedCount: number;
  hasFrames: boolean;
}

export function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * Probes whether the first frame exists, then progressively preloads all frames
 * while reporting progress to the caller.
 */
export async function preloadSequenceFrames(
  variant: 'desktop' | 'mobile',
  count: number = FRAME_COUNT,
  onProgress?: (loaded: number, total: number, img: HTMLImageElement | null, index: number) => void
): Promise<PreloadResult> {
  const images: (HTMLImageElement | null)[] = new Array(count).fill(null);

  // Quick probe on frame 1 so we don't fire 120 404 requests if frames aren't generated yet
  const firstFrame = await loadImage(getFramePath(1, variant));
  if (!firstFrame) {
    return {
      images,
      loadedCount: 0,
      failedCount: count,
      hasFrames: false,
    };
  }

  images[0] = firstFrame;
  let loadedCount = 1;
  let failedCount = 0;
  onProgress?.(loadedCount, count, firstFrame, 0);

  // Load remaining frames in parallel batches to keep network responsive
  const BATCH_SIZE = 12;
  for (let start = 1; start < count; start += BATCH_SIZE) {
    const end = Math.min(start + BATCH_SIZE, count);
    const batch = [];
    for (let i = start; i < end; i++) {
      batch.push(
        loadImage(getFramePath(i + 1, variant)).then((img) => {
          images[i] = img;
          if (img) {
            loadedCount++;
          } else {
            failedCount++;
          }
          onProgress?.(loadedCount + failedCount, count, img, i);
        })
      );
    }
    await Promise.all(batch);
  }

  return {
    images,
    loadedCount,
    failedCount,
    hasFrames: loadedCount > 0,
  };
}
