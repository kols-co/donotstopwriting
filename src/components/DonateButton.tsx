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
        className="relative max-h-[90vh] w-full max-w-[420px] overflow-y-auto rounded-[28px] border border-neutral-200/70 bg-white p-6 text-left font-sans shadow-2xl animate-scale-in dark:border-neutral-800/70 dark:bg-[#1C1C1E] sm:p-7"
      >
        <button
          ref={closeButtonRef}
          onClick={closeModal}
          className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 transition-colors hover:text-slate-600 focus:outline-none dark:text-neutral-500 dark:hover:text-neutral-300"
          aria-label="Close donation dialog"
        >
          <X size={18} />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#E52525]/10 text-[#E52525]">
            <Heart size={26} fill="currentColor" strokeWidth={1.5} />
          </div>

          <h2
            id="donate-title"
            className="font-serif text-xl font-bold tracking-tight text-slate-900 dark:text-neutral-100 sm:text-2xl"
          >
            Support Do Not Stop Writing
          </h2>

          <p
            id="donate-description"
            className="mt-3 text-[13px] leading-relaxed text-slate-600 dark:text-neutral-400"
          >
            Thank you for writing with us. Donations help cover the domain and hosting costs that
            keep this app online.
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-slate-500 dark:text-neutral-500">
            Can&apos;t donate? No worries at all. Keep using the app and keep writing. We&apos;re glad
            you&apos;re here.
          </p>
        </div>

        <div className="mt-6 flex flex-col items-center">
          <p className="text-[12px] font-semibold tracking-wide text-slate-700 dark:text-neutral-300">
            Donate a minimum of ₹100 via UPI
          </p>

          <div className="mt-3 rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm dark:border-neutral-700">
            <QRCodeSVG
              value={UPI_URI}
              size={190}
              level="M"
              marginSize={2}
              bgColor="#FFFFFF"
              fgColor="#111111"
              title={`UPI QR code for ${UPI_ID}`}
            />
          </div>

          <button
            onClick={copyUpiId}
            className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-dashed border-neutral-300 px-4 py-2.5 text-sm text-slate-700 transition-colors hover:border-neutral-400 hover:bg-neutral-50 focus:outline-none dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:bg-neutral-900/50"
            aria-label={`Copy UPI ID ${UPI_ID}`}
          >
            <span className="font-mono tracking-wide">{UPI_ID}</span>
            {copied ? (
              <Check size={14} className="text-green-600 dark:text-green-400" />
            ) : (
              <Copy size={14} className="text-slate-400 dark:text-neutral-500" />
            )}
          </button>

          <span className="sr-only" role="status" aria-live="polite">
            {copied ? 'UPI ID copied to clipboard' : ''}
          </span>

          <p className="mt-2 text-center text-[11px] leading-relaxed text-slate-400 dark:text-neutral-500">
            Scan with any UPI app, or tap the ID to copy it.
          </p>

          <a
            href={UPI_URI}
            className="mt-3 inline-flex items-center justify-center rounded-xl bg-[#111111] px-5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-[#111111] sm:hidden"
          >
            Open UPI app
          </a>
        </div>

        <div className="mt-6 flex justify-center">
          <button
            onClick={closeModal}
            className="text-[11px] font-medium text-slate-400 transition-colors hover:text-slate-600 focus:outline-none dark:text-neutral-500 dark:hover:text-neutral-300"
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
