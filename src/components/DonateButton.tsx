import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, Heart, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

const UPI_ID = 'hoxdo@ptaxis';
const UPI_PAYEE_NAME = 'Do Not Stop Writing';
const UPI_URI = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(UPI_PAYEE_NAME)}&tn=${encodeURIComponent('Support Do Not Stop Writing')}&cu=INR`;

const DonateButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openModal = () => {
    setCopied(false);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setCopied(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModal();
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    };
  }, []);

  const copyUpiId = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = UPI_ID;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    copyTimeoutRef.current = setTimeout(() => setCopied(false), 2000);
  };

  const modal = isOpen ? (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center bg-[#0A0A0C]/55 p-4 backdrop-blur-md dark:bg-black/85"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeModal();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="donate-title"
        aria-describedby="donate-description"
        className="relative w-full max-w-[760px] rounded-[28px] border border-neutral-200/70 bg-white p-4 font-sans text-left shadow-2xl animate-scale-in dark:border-neutral-800/70 dark:bg-[#1C1C1E] sm:p-8"
      >
        <button
          ref={closeButtonRef}
          onClick={closeModal}
          className="absolute right-3 top-3 z-10 rounded-full p-1.5 text-slate-400 transition-colors hover:text-slate-600 focus:outline-none dark:text-neutral-500 dark:hover:text-neutral-300 sm:right-5 sm:top-5"
          aria-label="Close donation dialog"
        >
          <X size={18} />
        </button>

        <div className="grid grid-cols-[minmax(0,1fr)_112px] items-center gap-3 pt-5 sm:grid-cols-[minmax(0,1fr)_220px] sm:gap-8 sm:pt-2">
          {/* Message */}
          <div className="text-center sm:text-left">
            <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#E52525]/10 text-[#E52525] dark:bg-[#E52525]/15 sm:mx-0 sm:mb-4 sm:h-14 sm:w-14">
              <Heart className="h-4 w-4 sm:h-6 sm:w-6" fill="currentColor" strokeWidth={1.5} />
            </div>

            <h2
              id="donate-title"
              className="font-serif text-[17px] font-bold leading-[1.15] tracking-tight text-slate-900 dark:text-neutral-100 sm:text-2xl"
            >
              Support Do Not Stop Writing
            </h2>

            <p
              id="donate-description"
              className="mt-1.5 text-[11px] leading-[1.5] text-slate-600 dark:text-neutral-400 sm:mt-3 sm:text-[13px] sm:leading-relaxed"
            >
              Thank you for writing with us. Donations help cover domain and hosting costs
              <span className="hidden sm:inline"> that keep this app online</span>.
            </p>
            <p className="mt-1 text-[11px] leading-[1.5] text-slate-500 dark:text-neutral-500 sm:mt-2 sm:text-[13px] sm:leading-relaxed">
              Can&apos;t donate? No worries at all. Keep using the app and keep writing.
              <span className="hidden sm:inline"> We&apos;re glad you&apos;re here.</span>
            </p>

            <button
              onClick={copyUpiId}
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-neutral-300 px-2 py-1.5 text-[10px] text-slate-700 transition-colors hover:border-neutral-400 hover:bg-neutral-50 focus:outline-none dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:bg-neutral-900/50 sm:mt-5 sm:w-auto sm:gap-2 sm:rounded-xl sm:px-4 sm:py-2.5 sm:text-sm"
              aria-label={`Copy UPI ID ${UPI_ID}`}
            >
              <span className="font-mono tracking-wide">{UPI_ID}</span>
              {copied ? (
                <Check className="h-3 w-3 text-green-600 dark:text-green-400 sm:h-3.5 sm:w-3.5" />
              ) : (
                <Copy className="h-3 w-3 text-slate-400 dark:text-neutral-500 sm:h-3.5 sm:w-3.5" />
              )}
            </button>

            <span className="sr-only" role="status" aria-live="polite">
              {copied ? 'UPI ID copied to clipboard' : ''}
            </span>

            <p className="mt-1 text-center text-[9px] leading-snug text-slate-400 dark:text-neutral-500 sm:mt-2 sm:text-left sm:text-[11px] sm:leading-relaxed">
              <span className="sm:hidden">Tap the ID to copy.</span>
              <span className="hidden sm:inline">Scan with any UPI app, or tap the ID to copy it.</span>
            </p>

            <a
              href={UPI_URI}
              className="mt-1.5 inline-flex text-[10px] font-semibold text-slate-500 underline underline-offset-2 transition-colors hover:text-slate-800 dark:text-neutral-400 dark:hover:text-neutral-200 sm:hidden"
            >
              Open UPI app
            </a>
          </div>

          {/* QR code */}
          <div className="flex flex-col items-center justify-center rounded-xl border border-neutral-100 bg-neutral-50/70 p-2 dark:border-neutral-800/60 dark:bg-neutral-900/30 sm:rounded-2xl sm:border-0 sm:bg-transparent sm:p-0">
            <p className="mb-1.5 text-center text-[9px] font-semibold leading-tight text-slate-700 dark:text-neutral-300 sm:mb-3 sm:text-[11px]">
              <span className="sm:hidden">Donate ₹100+ via UPI</span>
              <span className="hidden sm:inline">Donate a minimum of ₹100 via UPI</span>
            </p>

            <div className="rounded-lg border border-neutral-200 bg-white p-1.5 shadow-sm dark:border-neutral-700 sm:rounded-2xl sm:p-3">
              <QRCodeSVG
                value={UPI_URI}
                size={190}
                level="M"
                marginSize={2}
                bgColor="#FFFFFF"
                fgColor="#111111"
                title={`UPI QR code for ${UPI_ID}`}
                className="h-auto w-[94px] sm:w-[190px]"
              />
            </div>

            <p className="mt-1.5 text-center text-[8px] leading-tight text-slate-400 dark:text-neutral-500 sm:mt-3 sm:text-[11px]">
              Scan with any UPI app
            </p>
          </div>
        </div>

        <div className="mt-3 flex justify-center sm:mt-5">
          <button
            onClick={closeModal}
            className="text-[10px] font-medium text-slate-400 transition-colors hover:text-slate-600 focus:outline-none dark:text-neutral-500 dark:hover:text-neutral-300 sm:text-[11px]"
          >
            Keep writing
          </button>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <button
        onClick={openModal}
        className="rounded-full p-3 text-[#E52525]/80 transition-colors hover:bg-neutral-100 hover:text-[#E52525] focus:outline-none dark:text-[#E52525]/80 dark:hover:bg-neutral-900 dark:hover:text-[#E52525]"
        aria-label="Support Do Not Stop Writing"
        aria-haspopup="dialog"
        title="Support us"
      >
        <Heart size={20} strokeWidth={1.5} />
      </button>

      {typeof document !== 'undefined' && modal ? createPortal(modal, document.body) : null}
    </>
  );
};

export default DonateButton;
