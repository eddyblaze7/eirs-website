import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { site } from '../data/site.mjs';
import { DownloadButton } from './ui';

export const nav = [['/eirs/', 'EIRS'], ['/price/', 'Price'], ['/help/', 'Help'], ['/services/', 'Services'], ['/contact/', 'Contact']];

export default function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', close);
    return () => removeEventListener('keydown', close);
  }, []);
  const links = (look: string) => nav.map(([href, name]) => (
    <a key={href} href={href} aria-current={path === href ? 'page' : undefined} className={look}>{name}</a>
  ));
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/90 backdrop-blur">
      <div className="shell flex items-center gap-3 py-3">
        <a href="/" className="mr-auto flex min-w-0 items-center gap-2.5 text-base font-bold leading-tight sm:text-lg">
          <img src="/img/company.webp" width="44" height="43" alt="" className="size-10 sm:size-11" />{site.company}
        </a>
        <nav aria-label="Main" className="mr-3 hidden gap-1 lg:flex">
          {links('rounded-full px-3.5 py-2 font-medium transition-colors hover:bg-sky/25 aria-[current]:bg-mark aria-[current]:font-bold')}
        </nav>
        <DownloadButton small />
        <button type="button" className="grid size-11 shrink-0 place-items-center rounded-full border border-line lg:hidden" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close the menu' : 'Open the menu'} onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <nav id="menu" aria-label="Menu" hidden={!open} className="pop border-t border-line bg-white lg:hidden">
        <div className="shell grid py-2">{links('border-b border-line py-3.5 text-lg font-semibold last:border-0 aria-[current]:text-aqua')}</div>
      </nav>
      <noscript><nav className="shell flex flex-wrap gap-x-5 pb-3 lg:hidden">{links('py-2 underline')}</nav></noscript>
    </header>
  );
}
