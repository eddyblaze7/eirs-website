import { Mail, MapPin, Phone } from 'lucide-react';
import { site } from '../data/site.mjs';
import { nav } from './Header';
import { Fill } from './ui';

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="shell grid gap-10 pb-8 pt-16 md:grid-cols-[1.3fr_1.2fr_1fr]">
        <div>
          <p className="flex items-center gap-3.5 text-xl font-bold"><img src="/img/company.webp" width="56" height="55" alt="" className="rounded-xl" />{site.company}</p>
          <p className="mt-4 max-w-[42ch] text-white/80">Maker of EIRS, the Enterprise Intelligence Retrieval System. Custom software, business automation, private AI and practical training. Registered in Ghana.</p>
        </div>
        <address className="grid content-start gap-4 not-italic [&_svg]:mt-1 [&_svg]:shrink-0 [&_svg]:text-mist">
          <a className="flex gap-3 break-all hover:underline" href={`mailto:${site.email}`}><Mail size={19} aria-hidden />{site.email}</a>
          <a className="flex gap-3 hover:underline" href={`tel:${(site.phone ?? '').replace(/[^+\d]/g, '')}`}><Phone size={19} aria-hidden /><Fill value={site.phone} label="phone number" /></a>
          <p className="flex gap-3"><MapPin size={19} aria-hidden /><Fill value={site.address} label="business address" /></p>
        </address>
        <nav aria-label="More" className="grid grid-cols-2 content-start gap-x-6">
          {[...nav, ['/privacy/', 'Privacy'], ['/agreement/', 'Agreement']].map(([href, name]) => <a key={href} href={href} className="py-2 hover:underline">{name}</a>)}
        </nav>
        <p className="border-t border-white/20 pt-6 text-sm text-white/70 md:col-span-3">© {new Date().getFullYear()} {site.company}. Windows is a trademark of Microsoft.</p>
      </div>
    </footer>
  );
}
