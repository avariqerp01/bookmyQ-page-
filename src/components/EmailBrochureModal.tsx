import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  FileText,
  Loader2,
  Mail,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import {
  buildEmailBrochureHtml,
  buildEmailBrochureText,
  EMAIL_PREHEADER,
  EMAIL_SUBJECT,
  getDefaultEmailImages,
  getEmbeddedEmailImages,
  type EmailImageMap,
} from '../utils/emailBrochure';

interface EmailBrochureModalProps {
  open: boolean;
  onClose: () => void;
}

type EmailView = 'preview' | 'html' | 'text';
type DeviceWidth = 'desktop' | 'mobile';

export function EmailBrochureModal({ open, onClose }: EmailBrochureModalProps) {
  const [view, setView] = useState<EmailView>('preview');
  const [device, setDevice] = useState<DeviceWidth>('desktop');
  const [status, setStatus] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [embeddedImages, setEmbeddedImages] = useState<EmailImageMap | null>(null);

  useEffect(() => {
    if (!open || embeddedImages) return;
    let active = true;
    getEmbeddedEmailImages()
      .then((imgs) => {
        if (active) setEmbeddedImages(imgs);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [open, embeddedImages]);

  const emailHtml = useMemo(() => buildEmailBrochureHtml(getDefaultEmailImages()), []);
  const previewEmailHtml = useMemo(
    () => (embeddedImages ? buildEmailBrochureHtml(embeddedImages) : emailHtml),
    [embeddedImages, emailHtml]
  );
  const emailText = useMemo(() => buildEmailBrochureText(), []);

  if (!open) return null;

  const flash = (msg: string) => {
    setStatus(msg);
    window.setTimeout(() => setStatus(null), 3200);
  };

  const handleCopyRichEmail = async () => {
    try {
      if (typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
        const htmlBlob = new Blob([emailHtml], { type: 'text/html' });
        const textBlob = new Blob([emailText], { type: 'text/plain' });
        await navigator.clipboard.write([
          new ClipboardItem({
            'text/html': htmlBlob,
            'text/plain': textBlob,
          }),
        ]);
        flash('Rich email copied — paste straight into Gmail or Outlook');
        return;
      }
      await navigator.clipboard.writeText(emailHtml);
      flash('HTML email copied to clipboard');
    } catch {
      await navigator.clipboard.writeText(emailText).catch(() => {});
      flash('Copied plain-text version');
    }
  };

  const handleCopyRawHtml = async () => {
    await navigator.clipboard.writeText(emailHtml);
    flash('Raw HTML source copied');
  };

  const handleCopyText = async () => {
    await navigator.clipboard.writeText(emailText);
    flash('Plain text email copied');
  };

  const handleCopySubject = async () => {
    await navigator.clipboard.writeText(EMAIL_SUBJECT);
    flash('Subject line copied');
  };

  const handleDownloadHtml = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    try {
      const embeddedImages = await getEmbeddedEmailImages();
      const standaloneHtml = buildEmailBrochureHtml(embeddedImages);
      const blob = new Blob([standaloneHtml], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'BookmyQ-Email-Brochure.html';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      flash('Self-contained HTML email downloaded');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="BookmyQ Email Brochure Format"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#404040]/60 backdrop-blur-xs p-3 sm:p-6"
    >
      <div className="bg-white border border-[#CAC0B0] rounded-2xl shadow-2xl w-full max-w-[1040px] max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-[#CAC0B0] flex items-center justify-between gap-4 bg-[#F2EEE7]">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-lg bg-[#385197] text-[#FFCC3F] inline-flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2 className="font-bold text-base text-[#404040] leading-tight truncate">
                Email Brochure Format
              </h2>
              <p className="text-xs text-[#404040]/70 truncate">
                Table-based 600px HTML layout built for Gmail, Outlook, Apple Mail &amp; ESPs
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close email brochure modal"
            className="p-2 rounded-lg text-[#404040]/75 hover:bg-white hover:text-[#404040] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Subject & Preheader Strip */}
        <div className="px-5 sm:px-6 py-3 border-b border-[#CAC0B0]/70 bg-white flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-0.5">
            <p className="text-xs text-[#404040] truncate">
              <span className="font-bold text-[#385197]">Subject:</span> {EMAIL_SUBJECT}
            </p>
            <p className="text-[11px] text-[#404040]/65 truncate">
              <span className="font-semibold">Preheader:</span> {EMAIL_PREHEADER}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopySubject}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#CAC0B0] bg-[#F2EEE7] text-xs font-semibold text-[#404040] hover:border-[#385197] hover:text-[#385197] transition-colors whitespace-nowrap cursor-pointer shrink-0"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Subject</span>
          </button>
        </div>

        {/* Controls Bar */}
        <div className="px-5 sm:px-6 py-3 border-b border-[#CAC0B0]/70 bg-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F2EEE7] border border-[#CAC0B0]">
              {(
                [
                  { id: 'preview', label: 'Preview', icon: Mail },
                  { id: 'html', label: 'HTML Code', icon: Code2 },
                  { id: 'text', label: 'Plain Text', icon: FileText },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setView(id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    view === id
                      ? 'bg-[#385197] text-white'
                      : 'text-[#404040] hover:text-[#385197]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {view === 'preview' && (
              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#F2EEE7] border border-[#CAC0B0]">
                <button
                  type="button"
                  onClick={() => setDevice('desktop')}
                  aria-label="Desktop email preview"
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    device === 'desktop'
                      ? 'bg-white text-[#385197] shadow-xs'
                      : 'text-[#404040]/75 hover:text-[#404040]'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDevice('mobile')}
                  aria-label="Mobile email preview"
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    device === 'mobile'
                      ? 'bg-white text-[#385197] shadow-xs'
                      : 'text-[#404040]/75 hover:text-[#404040]'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Mobile</span>
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={
                view === 'html'
                  ? handleCopyRawHtml
                  : view === 'text'
                  ? handleCopyText
                  : handleCopyRichEmail
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#385197] text-white text-xs font-semibold hover:bg-[#404040] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5 text-[#FFCC3F]" />
              <span>
                {view === 'html'
                  ? 'Copy HTML'
                  : view === 'text'
                  ? 'Copy Plain Text'
                  : 'Copy for Gmail / Outlook'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleDownloadHtml}
              disabled={isDownloading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#CAC0B0] text-[#404040] text-xs font-semibold hover:border-[#385197] hover:text-[#385197] disabled:opacity-70 transition-colors whitespace-nowrap cursor-pointer"
            >
              {isDownloading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Packing HTML...</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .html</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Status Toast Strip */}
        {status && (
          <div className="px-5 sm:px-6 py-2 bg-[#385197] text-white text-xs font-semibold flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-[#FFCC3F] shrink-0" />
            <span>{status}</span>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-auto bg-[#E9E3D8] p-4 sm:p-6 flex justify-center">
          {view === 'preview' && (
            <div
              className={`bg-[#F2EEE7] rounded-xl shadow-lg border border-[#CAC0B0] overflow-hidden transition-all duration-200 h-[62vh] min-h-[420px] ${
                device === 'mobile' ? 'w-[375px] max-w-full' : 'w-full max-w-[680px]'
              }`}
            >
              <iframe
                title="BookmyQ Email Brochure Preview"
                srcDoc={previewEmailHtml}
                className="w-full h-full border-0 bg-[#F2EEE7]"
              />
            </div>
          )}

          {view === 'html' && (
            <pre className="w-full max-h-[62vh] overflow-auto rounded-xl bg-[#262626] text-[#F2EEE7] p-4 text-[11.5px] leading-relaxed font-mono border border-[#404040]">
              <code>{emailHtml}</code>
            </pre>
          )}

          {view === 'text' && (
            <pre className="w-full max-w-[680px] max-h-[62vh] overflow-auto rounded-xl bg-white text-[#404040] p-6 text-xs leading-relaxed font-mono border border-[#CAC0B0] whitespace-pre-wrap">
              {emailText}
            </pre>
          )}
        </div>

        {/* Helpful Footer Note */}
        <div className="px-5 sm:px-6 py-2.5 bg-[#F2EEE7] border-t border-[#CAC0B0] text-[11px] text-[#404040]/75 flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong>Tip:</strong> Click <em>Copy for Gmail / Outlook</em> and paste directly into a new email compose window, or download the self-contained <code>.html</code> file to share offline.
          </span>
          <span className="text-[#404040]/60">600px responsive email layout</span>
        </div>
      </div>
    </div>
  );
}
