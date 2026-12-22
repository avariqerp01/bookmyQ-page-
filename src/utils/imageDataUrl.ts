import { IMAGES, Q_MASCOT_IMAGE } from '../data/bookmyqData';

export interface BrochureImageSet {
  calmReception: string;
  storefrontWebMobile: string;
  multibranchOps: string;
  whatsappGuest: string;
  qMascot: string;
}

export const DEFAULT_BROCHURE_IMAGES: BrochureImageSet = {
  calmReception: IMAGES.calmReception,
  storefrontWebMobile: IMAGES.storefrontWebMobile,
  multibranchOps: IMAGES.multibranchOps,
  whatsappGuest: IMAGES.whatsappGuest,
  qMascot: Q_MASCOT_IMAGE,
};

const dataUrlCache = new Map<string, string>();

/**
 * Loads a same-origin image URL and encodes it as a clean, compact base64
 * data URL using <canvas>. Uses fetch(credentials: 'same-origin') first so
 * authenticated preview proxies always serve the real image bytes, then falls
 * back to direct Image loading.
 */
async function encodeImageToDataUrl(
  url: string,
  options: { maxWidth: number; format: 'jpeg' | 'png'; quality?: number }
): Promise<string> {
  const cacheKey = `${url}|${options.maxWidth}|${options.format}|${options.quality ?? 0.9}`;
  const cached = dataUrlCache.get(cacheKey);
  if (cached) return cached;

  const drawToDataUrl = (img: HTMLImageElement): string => {
    const srcW = img.naturalWidth || img.width;
    const srcH = img.naturalHeight || img.height;
    if (!srcW || !srcH) {
      throw new Error(`Image has zero dimensions: ${url}`);
    }
    const scale = srcW > options.maxWidth ? options.maxWidth / srcW : 1;
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(srcW * scale));
    canvas.height = Math.max(1, Math.round(srcH * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not create 2D canvas context');
    }
    if (options.format === 'jpeg') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return options.format === 'png'
      ? canvas.toDataURL('image/png')
      : canvas.toDataURL('image/jpeg', options.quality ?? 0.9);
  };

  // Strategy 1: fetch with same-origin credentials -> object URL -> canvas
  try {
    const response = await fetch(url, { credentials: 'same-origin', cache: 'force-cache' });
    if (response.ok) {
      const contentType = response.headers.get('content-type') || '';
      if (contentType.startsWith('image/')) {
        const blob = await response.blob();
        const objectUrl = URL.createObjectURL(blob);
        try {
          const img = new Image();
          await new Promise<void>((resolve, reject) => {
            img.onload = () => resolve();
            img.onerror = () => reject(new Error(`Failed decoding blob for ${url}`));
            img.src = objectUrl;
          });
          const dataUrl = drawToDataUrl(img);
          dataUrlCache.set(cacheKey, dataUrl);
          return dataUrl;
        } finally {
          URL.revokeObjectURL(objectUrl);
        }
      }
    }
  } catch {
    // Fall through to Strategy 2
  }

  // Strategy 2: draw directly from an already-loaded visible DOM <img> matching this URL
  if (typeof document !== 'undefined') {
    const absoluteTarget = new URL(url, window.location.href).href;
    const domImg = Array.from(document.querySelectorAll('img')).find((el) => {
      try {
        return (
          el.complete &&
          el.naturalWidth > 0 &&
          new URL(el.currentSrc || el.src, window.location.href).href === absoluteTarget
        );
      } catch {
        return false;
      }
    });
    if (domImg) {
      try {
        const dataUrl = drawToDataUrl(domImg);
        dataUrlCache.set(cacheKey, dataUrl);
        return dataUrl;
      } catch {
        // Fall through to Strategy 3
      }
    }
  }

  // Strategy 3: fresh Image() load
  try {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error(`Failed loading ${url}`));
      img.src = url;
    });
    const dataUrl = drawToDataUrl(img);
    dataUrlCache.set(cacheKey, dataUrl);
    return dataUrl;
  } catch {
    return url;
  }
}

export async function getBrochureImageDataUrls(): Promise<BrochureImageSet> {
  const [calmReception, storefrontWebMobile, multibranchOps, whatsappGuest, qMascot] =
    await Promise.all([
      encodeImageToDataUrl(DEFAULT_BROCHURE_IMAGES.calmReception, {
        maxWidth: 1200,
        format: 'jpeg',
        quality: 0.9,
      }),
      encodeImageToDataUrl(DEFAULT_BROCHURE_IMAGES.storefrontWebMobile, {
        maxWidth: 800,
        format: 'jpeg',
        quality: 0.88,
      }),
      encodeImageToDataUrl(DEFAULT_BROCHURE_IMAGES.multibranchOps, {
        maxWidth: 800,
        format: 'jpeg',
        quality: 0.88,
      }),
      encodeImageToDataUrl(DEFAULT_BROCHURE_IMAGES.whatsappGuest, {
        maxWidth: 800,
        format: 'jpeg',
        quality: 0.88,
      }),
      encodeImageToDataUrl(DEFAULT_BROCHURE_IMAGES.qMascot, {
        maxWidth: 280,
        format: 'png',
      }),
    ]);

  return {
    calmReception,
    storefrontWebMobile,
    multibranchOps,
    whatsappGuest,
    qMascot,
  };
}

export interface SocialImageSet extends BrochureImageSet {
  chaosDesk: string;
  queueStudio: string;
}

export const DEFAULT_SOCIAL_IMAGES: SocialImageSet = {
  ...DEFAULT_BROCHURE_IMAGES,
  chaosDesk: IMAGES.chaosDesk,
  queueStudio: IMAGES.queueStudio,
};

export async function getSocialImageDataUrls(): Promise<SocialImageSet> {
  const [brochureImages, chaosDesk, queueStudio] = await Promise.all([
    getBrochureImageDataUrls(),
    encodeImageToDataUrl(IMAGES.chaosDesk, {
      maxWidth: 1000,
      format: 'jpeg',
      quality: 0.88,
    }),
    encodeImageToDataUrl(IMAGES.queueStudio, {
      maxWidth: 1000,
      format: 'jpeg',
      quality: 0.88,
    }),
  ]);

  return {
    ...brochureImages,
    chaosDesk,
    queueStudio,
  };
}
