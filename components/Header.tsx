const links = [
  { href: "#care", label: "Care" },
  { href: "#approach", label: "Your visit" },
  { href: "#values", label: "Values" },
  { href: "#future", label: "Future" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-20">
      <div className="relative mx-auto flex max-w-6xl items-center justify-end gap-8 px-6 py-3">
        <a href="#top" aria-label="Premium Care Services Limited, home" className="mr-auto flex shrink-0 items-center gap-2.5">
          <svg aria-hidden="true" viewBox="0 0 40 40" className="h-9 w-9 text-teal-700" fill="none">
            <path d="M11 7.5c3.4-2.1 6.1.4 9 .4s5.6-2.5 9-.4c4.5 2.8 3.1 8.1 1.5 12.2-1.5 3.8-2.2 12.9-5.2 13.1-2.8.2-2.5-9.5-5.3-9.5s-2.5 9.7-5.3 9.5c-3-.2-3.7-9.3-5.2-13.1C7.9 15.6 6.5 10.3 11 7.5Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M20 10.5v8m-4-4h8" stroke="#d2ad3f" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-semibold tracking-tight text-navy-deep">Premium Care</span>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.19em] text-teal-700">Services Limited</span>
          </span>
        </a>
        <nav aria-label="Primary" className="absolute left-1/2 hidden -translate-x-1/2 gap-8 text-sm text-navy md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-sky">{l.label}</a>
          ))}
        </nav>
        <a href="#contact" className="rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-white transition hover:bg-navy-deep">
          Get in touch
        </a>
      </div>
    </header>
  );
}
