import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { SITE_INFO } from '../data/zaytoon';

export type PageKey =
  | 'home'
  | 'books'
  | 'about'
  | 'blog'
  | 'faq'
  | 'contact'
  | 'docs'
  | '404';

interface SiteHeaderProps {
  activePage: PageKey;
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_ITEMS: Array<{ key: PageKey; href: string; label: string }> = [
  { key: 'books', href: 'books.html', label: 'الكتب' },
  { key: 'about', href: 'about.html', label: 'من نحن' },
  { key: 'blog', href: 'blog.html', label: 'المدونة' },
  { key: 'faq', href: 'faq.html', label: 'الأسئلة الشائعة' },
  { key: 'contact', href: 'contact.html', label: 'تواصل معنا' },
];

export function SiteHeader({ activePage, bagCount, onOpenBag }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D8CFC0] bg-[#F8F5EE]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="index.html"
          className="font-serif text-2xl font-bold text-[#1F1B17] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F2A38]"
        >
          {SITE_INFO.name}
        </a>

        {/* Zone 2: 5 Single-line Nav Links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5C5248]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.key;
            return (
              <a
                key={item.key}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 border-b py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F2A38] ${
                  isActive
                    ? 'border-[#1F2A38] text-[#1F1B17]'
                    : 'border-transparent hover:border-[#8B6E4E] hover:text-[#1F1B17]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`فتح حقيبة الكتب، ${bagCount} عناصر`}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#1F2A38] px-4 py-2 text-xs font-medium text-[#F8F5EE] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#2C3A4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F2A38] cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">الحقيبة ({bagCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#D8CFC0] text-[#1F1B17] md:hidden cursor-pointer"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav
          aria-label="قائمة الجوال"
          className="border-t border-[#D8CFC0] bg-[#F8F5EE] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col">
            <a
              href="index.html"
              className="flex min-h-[44px] items-center border-b border-[#E6DFD1] text-sm font-medium text-[#1F1B17]"
            >
              الرئيسية
            </a>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="flex min-h-[44px] items-center border-b border-[#E6DFD1] text-sm font-medium text-[#1F1B17]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="docs.html"
              className="flex min-h-[44px] items-center text-sm font-medium text-[#1F1B17]"
            >
              توثيق المشروع
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
