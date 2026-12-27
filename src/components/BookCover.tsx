import { useState } from 'react';
import type { Book } from '../types/bookstore';

interface BookCoverProps {
  book: Book;
  size?: 'card' | 'detail' | 'thumb';
  preferJacket?: boolean;
  className?: string;
}

function JacketMotif({ motif, color }: { motif: Book['jacket']['motif']; color: string }) {
  switch (motif) {
    case 'leaf':
    case 'botanical':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 opacity-80" fill="none" stroke={color} strokeWidth="1.25">
          <path d="M32 54V14" strokeLinecap="round" />
          <path d="M32 42c-10-1-16-9-16-19 10 1 16 9 16 19Z" />
          <path d="M32 34c10-1 16-9 16-19-10 1-16 9-16 19Z" />
          <path d="M32 23c-6-1-10-5-10-11 6 1 10 5 10 11Z" />
        </svg>
      );
    case 'wave':
      return (
        <svg viewBox="0 0 64 40" className="h-9 w-16 opacity-85" fill="none" stroke={color} strokeWidth="1.5">
          <path d="M4 26c10 0 14-16 26-16 4 0 6 3 4 6 4-1 8 2 9 5 4 3 10 5 17 5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 32c8-2 16-2 24 0s16 2 22 0" strokeLinecap="round" opacity="0.55" />
        </svg>
      );
    case 'horizon':
      return (
        <svg viewBox="0 0 64 32" className="h-7 w-16 opacity-85" fill="none" stroke={color} strokeWidth="1.25">
          <line x1="6" y1="12" x2="58" y2="12" />
          <line x1="6" y1="18" x2="58" y2="18" strokeOpacity="0.6" />
          <line x1="16" y1="24" x2="48" y2="24" strokeOpacity="0.4" />
        </svg>
      );
    case 'arch':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 opacity-75" fill="none" stroke={color} strokeWidth="1.25">
          <path d="M16 52V30c0-8.8 7.2-16 16-16s16 7.2 16 16v22" />
          <path d="M24 52V32c0-4.4 3.6-8 8-8s8 3.6 8 8v20" strokeOpacity="0.6" />
          <line x1="12" y1="52" x2="52" y2="52" />
        </svg>
      );
    case 'frame':
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 opacity-70" fill="none" stroke={color} strokeWidth="1.1">
          <rect x="12" y="12" width="40" height="40" />
          <rect x="19" y="19" width="26" height="26" strokeOpacity="0.65" />
          <circle cx="32" cy="32" r="4" strokeOpacity="0.8" />
        </svg>
      );
    case 'lines':
    default:
      return (
        <svg viewBox="0 0 64 40" className="h-8 w-16 opacity-80" fill="none" stroke={color} strokeWidth="1.3">
          <rect x="8" y="8" width="48" height="24" fill={color} fillOpacity="0.12" stroke="none" />
          <line x1="8" y1="14" x2="56" y2="14" />
          <line x1="8" y1="20" x2="56" y2="20" />
          <line x1="8" y1="26" x2="56" y2="26" />
        </svg>
      );
  }
}

export function BookCover({ book, size = 'card', preferJacket = false, className = '' }: BookCoverProps) {
  const [imageError, setImageError] = useState(false);
  const showPhoto = Boolean(book.imageUrl && !preferJacket && !imageError);

  if (showPhoto) {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#ECE5D7] ${className}`}>
        <img
          src={book.imageUrl}
          alt={`${book.title} — ${book.author}`}
          referrerPolicy="no-referrer"
          loading={size === 'detail' ? 'eager' : 'lazy'}
          onError={() => setImageError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const isThumb = size === 'thumb';
  const isDetail = size === 'detail';

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center bg-[#ECE5D7] p-5 ${
        isThumb ? 'p-2' : isDetail ? 'p-8 sm:p-10' : 'p-6 sm:p-7'
      } ${className}`}
    >
      <div
        className={`relative flex h-full max-h-[92%] w-full max-w-[76%] flex-col justify-between overflow-hidden rounded-[2px] cloth-grain book-shadow transition-transform duration-200 ease-out group-hover:-translate-y-0.5 ${
          isThumb ? 'max-h-full max-w-full rounded-[1px]' : ''
        }`}
        style={{
          backgroundColor: book.jacket.clothColor,
          color: book.jacket.textColor,
        }}
      >
        {/* Right-hand clothbound spine crease for authentic Arabic editions */}
        <div
          className="absolute inset-y-0 right-0 w-[10%] border-l border-black/15"
          style={{ backgroundColor: book.jacket.spineBandColor }}
          aria-hidden="true"
        />

        <div
          className={`relative flex h-full flex-col justify-between pr-[15%] pl-[8%] ${
            isThumb ? 'py-2' : isDetail ? 'py-7' : 'py-5'
          }`}
        >
          {/* Top border rule & publisher */}
          <div className="flex flex-col gap-1.5 text-right">
            {!isThumb && (
              <div
                className="border-b pb-1.5 text-[10px] opacity-85"
                style={{ borderColor: `${book.jacket.accentColor}55` }}
              >
                {book.publisher}
              </div>
            )}
            <div
              className={`font-serif font-bold leading-[1.3] ${
                isThumb ? 'text-[10px]' : isDetail ? 'mt-3 text-3xl sm:text-4xl' : 'mt-2 text-2xl'
              }`}
            >
              {book.title}
            </div>
            {book.subtitle && !isThumb && (
              <div
                className={`font-sans opacity-75 ${isDetail ? 'text-xs' : 'text-[10px]'}`}
                dir="ltr"
                style={{ textAlign: 'right' }}
              >
                {book.subtitle}
              </div>
            )}
          </div>

          {/* Center debossed motif */}
          {!isThumb && (
            <div className="my-auto flex items-center justify-center py-3">
              <JacketMotif motif={book.jacket.motif} color={book.jacket.accentColor} />
            </div>
          )}

          {/* Author line */}
          <div
            className={`border-t pt-2 text-right font-sans font-medium ${
              isThumb ? 'truncate text-[8px] pt-1' : isDetail ? 'text-sm' : 'text-xs'
            }`}
            style={{ borderColor: `${book.jacket.accentColor}55` }}
          >
            {book.author}
          </div>
        </div>
      </div>
    </div>
  );
}
