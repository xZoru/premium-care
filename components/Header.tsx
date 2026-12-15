const links = [
  { href: "#care", label: "Care" },
  { href: "#approach", label: "Your visit" },
  { href: "#values", label: "Values" },
  { href: "#future", label: "Future" },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-20">
      <div className="relative mx-auto flex max-w-6xl items-center justify-end gap-8 px-6 py-3">
        <a href="#top" aria-label="Premium Care Services Limited, home" className="mr-auto flex shrink-0 items-center gap-2.5">
          <img src="/images/logo-new-transparent.png" alt="Premium Care Services Limited" className="h-14 w-24 shrink-0 object-contain" />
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
