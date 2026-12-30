import { SITE_CONFIG } from '../config/site';

interface HeaderProps {
  onNavigateHome: () => void;
  readingProgress?: number | null;
}

export function Header({
  onNavigateHome,
  readingProgress = null,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E5E5] bg-white">
      <div className="mx-auto flex h-16 max-w-4xl items-center px-6 sm:px-8">
        <a
          href="#/"
          onClick={(event) => {
            event.preventDefault();
            onNavigateHome();
          }}
          className="min-w-0 truncate text-[13.5px] leading-none tracking-[-0.01em] text-[#0A0A0A] transition-opacity duration-150 hover:opacity-70 whitespace-nowrap sm:text-[15px]"
        >
          <span className="font-bold text-[#0A0A0A]">{SITE_CONFIG.authorName}</span>
          <span className="font-normal text-[#737373]">
            {' '}
            / {SITE_CONFIG.publicationName}
          </span>
        </a>
      </div>

      {readingProgress !== null && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[1px] bg-transparent"
        >
          <div
            className="h-full origin-left bg-[#0A0A0A] will-change-transform"
            style={{ transform: `scaleX(${readingProgress})` }}
          />
        </div>
      )}
    </header>
  );
}
