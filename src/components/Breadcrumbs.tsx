interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="مسار التنقل" className="mb-6 text-xs text-[#6A5F54]">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, idx) => (
          <li key={item.label} className="inline-flex items-center gap-2">
            {item.href ? (
              <a
                href={item.href}
                className="transition-colors hover:text-[#1F1B17] hover:underline"
              >
                {item.label}
              </a>
            ) : (
              <span aria-current="page" className="font-medium text-[#1F1B17]">
                {item.label}
              </span>
            )}
            {idx < items.length - 1 && (
              <span aria-hidden="true" className="text-[#B5A998]">
                /
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
