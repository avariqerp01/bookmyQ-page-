import { useEffect, useRef, useState } from 'react';
import { toCanvas } from 'html-to-image';
import { jsPDF } from 'jspdf';
import {
  ArrowLeft,
  Columns2,
  Download,
  Loader2,
  Mail,
  Printer,
  Rows2,
  Share2,
} from 'lucide-react';
import {
  A4_HEIGHT_PX,
  A4_WIDTH_PX,
  BrochurePageOne,
  BrochurePageTwo,
  ScaledBrochureSheet,
} from './BrochureSheets';
import { EmailBrochureModal } from './EmailBrochureModal';
import { SocialLaunchKitModal } from './SocialLaunchKitModal';
import { getBrochureImageDataUrls, type BrochureImageSet } from '../utils/imageDataUrl';
import type { ModalIntent } from './HeroSection';

interface MarketingBrochureProps {
  onBackToSite: () => void;
  onOpenModal: (intent: ModalIntent) => void;
}

type LayoutMode = 'spread' | 'stacked';
type PaperFormat = 'a4' | 'a3';

async function waitForPaint() {
  await new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
  );
  await new Promise<void>((resolve) => window.setTimeout(resolve, 120));
}

async function waitForImages(container: HTMLElement) {
  const imgs = Array.from(container.querySelectorAll('img'));
  await Promise.all(
    imgs.map(async (img) => {
      if (!img.complete || img.naturalWidth === 0) {
        await new Promise<void>((resolve) => {
          img.addEventListener('load', () => resolve(), { once: true });
          img.addEventListener('error', () => resolve(), { once: true });
          window.setTimeout(resolve, 4000);
        });
      }
      if (typeof img.decode === 'function') {
        try {
          await img.decode();
        } catch {
          // Ignore decode errors for fallback visuals
        }
      }
    })
  );
}

async function captureSheetAsJpeg(el: HTMLElement): Promise<string> {
  const options = {
    width: A4_WIDTH_PX,
    height: A4_HEIGHT_PX,
    canvasWidth: A4_WIDTH_PX * 2,
    canvasHeight: A4_HEIGHT_PX * 2,
    pixelRatio: 2,
    cacheBust: false,
    backgroundColor: '#ffffff',
    skipAutoScale: true,
  };

  // Warm-up pass ensures embedded base64 images are fully decoded inside SVG
  // foreignObject on Safari/Chromium before reading final canvas pixels.
  await toCanvas(el, options);
  const canvas = await toCanvas(el, options);
  return canvas.toDataURL('image/jpeg', 0.93);
}

export function MarketingBrochure({ onBackToSite, onOpenModal }: MarketingBrochureProps) {
  const [layout, setLayout] = useState<LayoutMode>('spread');
  const [paperFormat, setPaperFormat] = useState<PaperFormat>('a4');
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [downloadNote, setDownloadNote] = useState<string | null>(null);
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [socialModalOpen, setSocialModalOpen] = useState(false);
  const [exportImages, setExportImages] = useState<BrochureImageSet | null>(null);
  const exportPage1Ref = useRef<HTMLDivElement | null>(null);
  const exportPage2Ref = useRef<HTMLDivElement | null>(null);

  // Sync @page print orientation/size with the selected brochure paper format.
  useEffect(() => {
    const styleId = 'bookmyq-dynamic-print-page';
    let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }
    styleEl.textContent =
      paperFormat === 'a3'
        ? `@media print { @page { size: A3 landscape; margin: 0; } }`
        : `@media print { @page { size: A4 portrait; margin: 0; } }`;
    return () => {
      styleEl?.remove();
    };
  }, [paperFormat]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    if (isDownloadingPdf) return;
    setIsDownloadingPdf(true);
    setDownloadNote(null);

    try {
      // 1. Pre-encode all brochure photos into compact base64 data URLs so
      //    html-to-image never relies on fragile external fetches or cacheBust.
      const inlinedImages = await getBrochureImageDataUrls();
      setExportImages(inlinedImages);

      // 2. Wait for React to mount the in-viewport export stage and decode all images & fonts.
      await waitForPaint();
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      if (!exportPage1Ref.current || !exportPage2Ref.current) {
        throw new Error('Export canvas not mounted');
      }

      await Promise.all([
        waitForImages(exportPage1Ref.current),
        waitForImages(exportPage2Ref.current),
      ]);
      await waitForPaint();

      // 3. Capture both exact A4 sheets sequentially to keep memory pressure low.
      const page1Img = await captureSheetAsJpeg(exportPage1Ref.current);
      const page2Img = await captureSheetAsJpeg(exportPage2Ref.current);

      if (paperFormat === 'a3') {
        const pdf = new jsPDF({
          orientation: 'landscape',
          unit: 'mm',
          format: 'a3',
          compress: true,
        });

        pdf.addImage(page1Img, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
        pdf.addImage(page2Img, 'JPEG', 210, 0, 210, 297, undefined, 'FAST');

        pdf.setDrawColor(202, 192, 176);
        pdf.setLineWidth(0.2);
        pdf.setLineDashPattern([2, 2], 0);
        pdf.line(210, 0, 210, 297);

        pdf.save('BookmyQ-Brochure-A3-Spread.pdf');
        setDownloadNote('A3 Spread PDF downloaded');
      } else {
        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: 'a4',
          compress: true,
        });

        pdf.addImage(page1Img, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
        pdf.addPage('a4', 'portrait');
        pdf.addImage(page2Img, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');

        pdf.save('BookmyQ-Brochure-A4.pdf');
        setDownloadNote('A4 PDF downloaded');
      }

      window.setTimeout(() => setDownloadNote(null), 3500);
    } catch {
      setDownloadNote('Export failed — opening print');
      window.setTimeout(() => setDownloadNote(null), 3500);
      window.print();
    } finally {
      setExportImages(null);
      setIsDownloadingPdf(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F2EEE7] text-[#404040] print:bg-white print:min-h-0">
      {/* Clean Bright Brochure Toolbar (Hidden in Print / PDF) */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#CAC0B0] print:hidden">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#404040]/80 hover:text-[#385197] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Website</span>
            </button>
            <span aria-hidden="true" className="text-[#CAC0B0] hidden sm:inline">
              /
            </span>
            <span className="hidden md:inline text-xs font-semibold text-[#404040]">
              BookmyQ 2-Page Brochure
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Preview Layout Toggle */}
            <div
              role="tablist"
              aria-label="Brochure preview layout"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F2EEE7] border border-[#CAC0B0]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={layout === 'spread'}
                onClick={() => setLayout('spread')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  layout === 'spread'
                    ? 'bg-[#385197] text-white'
                    : 'text-[#404040] hover:text-[#385197]'
                }`}
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Spread</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={layout === 'stacked'}
                onClick={() => setLayout('stacked')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  layout === 'stacked'
                    ? 'bg-[#385197] text-white'
                    : 'text-[#404040] hover:text-[#385197]'
                }`}
              >
                <Rows2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Single Pages</span>
              </button>
            </div>

            {/* Paper Size Selector (A4 Portrait vs A3 Landscape Spread) */}
            <div
              role="group"
              aria-label="PDF paper size"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F2EEE7] border border-[#CAC0B0]"
            >
              <button
                type="button"
                onClick={() => setPaperFormat('a4')}
                title="A4 Portrait — 210 × 297 mm (2 pages, best for email & office printing)"
                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  paperFormat === 'a4'
                    ? 'bg-white text-[#385197] shadow-xs'
                    : 'text-[#404040]/80 hover:text-[#385197]'
                }`}
              >
                A4 · 2 Pages
              </button>
              <button
                type="button"
                onClick={() => setPaperFormat('a3')}
                title="A3 Landscape — 420 × 297 mm (1-sheet foldable bi-fold spread)"
                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  paperFormat === 'a3'
                    ? 'bg-white text-[#385197] shadow-xs'
                    : 'text-[#404040]/80 hover:text-[#385197]'
                }`}
              >
                A3 · Spread
              </button>
            </div>

            {/* Email Brochure Format Button */}
            <button
              type="button"
              onClick={() => setEmailModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-[#CAC0B0] text-[#404040] text-xs font-semibold hover:border-[#385197] hover:text-[#385197] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5 text-[#385197]" />
              <span>Email Format</span>
            </button>

            {/* Social Media Debut Kit Button */}
            <button
              type="button"
              onClick={() => setSocialModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FFCC3F] border border-[#e6b635] text-[#404040] text-xs font-bold hover:bg-[#f2be2e] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5 text-[#385197]" />
              <span>Social Kit</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-[#CAC0B0] text-[#404040] text-xs font-semibold hover:border-[#385197] hover:text-[#385197] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print {paperFormat.toUpperCase()}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isDownloadingPdf}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#385197] text-white text-xs font-semibold hover:bg-[#404040] disabled:opacity-70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isDownloadingPdf ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Preparing {paperFormat.toUpperCase()}...</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5 text-[#FFCC3F]" />
                  <span>
                    {downloadNote ?? `Download ${paperFormat.toUpperCase()} PDF`}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Paper Size Helper Strip */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-5 text-center print:hidden">
        <p className="text-[11.5px] text-[#404040]/70">
          {paperFormat === 'a4'
            ? 'Formatted to exact ISO A4 Portrait (210 × 297 mm) · 2 full-bleed pages, ideal for email attachments & standard printing.'
            : 'Formatted to exact ISO A3 Landscape (420 × 297 mm) · 1 foldable bi-fold spread with subtle center fold guide.'}
        </p>
      </div>

      {/* Visible Scaled Preview Canvas (100% pixel-identical to PDF & Print) */}
      <div
        className={`mx-auto px-4 sm:px-8 py-6 sm:py-8 print:max-w-none print:p-0 print:m-0 ${
          layout === 'spread' ? 'max-w-[1440px]' : 'max-w-[840px]'
        }`}
      >
        <div
          className={`brochure-print-layout ${
            paperFormat === 'a3' ? 'brochure-print-a3' : 'brochure-print-a4'
          } ${
            layout === 'spread'
              ? 'grid grid-cols-1 xl:grid-cols-2 gap-8 items-start'
              : 'space-y-10'
          }`}
        >
          <div className="brochure-page">
            <ScaledBrochureSheet>
              <BrochurePageOne onOpenModal={onOpenModal} />
            </ScaledBrochureSheet>
          </div>

          <div className="brochure-page">
            <ScaledBrochureSheet>
              <BrochurePageTwo onOpenModal={onOpenModal} />
            </ScaledBrochureSheet>
          </div>
        </div>
      </div>

      {/*
        In-viewport export stage rendered strictly while generating the PDF so
        Chromium rasterizes and decodes every embedded data-URI image cleanly
        behind the opaque preparing overlay.
      */}
      {exportImages && (
        <div className="print:hidden" aria-hidden="true">
          <div className="fixed top-0 left-0 z-50 pointer-events-none">
            <div
              ref={exportPage1Ref}
              className="fixed top-0 left-0"
              style={{ width: `${A4_WIDTH_PX}px`, height: `${A4_HEIGHT_PX}px` }}
            >
              <BrochurePageOne interactive={false} images={exportImages} />
            </div>
            <div
              ref={exportPage2Ref}
              className="fixed top-0 left-0"
              style={{ width: `${A4_WIDTH_PX}px`, height: `${A4_HEIGHT_PX}px` }}
            >
              <BrochurePageTwo interactive={false} images={exportImages} />
            </div>
          </div>

          <div className="fixed inset-0 z-[60] bg-[#F2EEE7] flex flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#385197] text-[#FFCC3F] flex items-center justify-center shadow-lg">
              <Loader2 className="w-6 h-6 animate-spin" />
            </div>
            <p className="font-bold text-base text-[#404040]">
              Preparing high-resolution {paperFormat.toUpperCase()} brochure PDF...
            </p>
            <p className="text-xs text-[#404040]/70">
              Embedding photos, typography, and layout for crisp print &amp; email sharing.
            </p>
          </div>
        </div>
      )}

      <EmailBrochureModal open={emailModalOpen} onClose={() => setEmailModalOpen(false)} />
      <SocialLaunchKitModal open={socialModalOpen} onClose={() => setSocialModalOpen(false)} />
    </div>
  );
}
