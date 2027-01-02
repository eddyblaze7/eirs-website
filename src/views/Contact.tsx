import { Mail, MessageCircle } from 'lucide-react';
import { dark, Fill, Hero, light, Rows, Split } from '../components/ui';
import { site } from '../data/site.mjs';

export default function Contact() {
  const phone = site.phone ?? '';
  return (
    <>
      <Hero title="Contact Edd Innovation Solutions" lead="Write to us about a license, a problem, EIRS for your organisation, or a software project. We answer as well as we can, without a promised time.">
        <a className={`${dark} break-all`} href={`mailto:${site.email}`}><Mail size={19} className="shrink-0" aria-hidden /> {site.email}</a>
        {phone && <a className={light} href={`https://wa.me/${phone.replace(/\D/g, '')}`}><MessageCircle size={19} aria-hidden /> WhatsApp</a>}
      </Hero>
      <Split title="Business details">
        <Rows rows={[
          ['Business', `${site.company}, registered in Ghana`],
          ['Email', <a key="e" className="underline" href={`mailto:${site.email}`}>{site.email}</a>],
          ['Phone', <a key="p" className="underline" href={`tel:${phone.replace(/[^+\d]/g, '')}`}><Fill value={site.phone} label="phone number" /></a>],
          ['Address', <Fill key="a" value={site.address} label="business address" />],
        ]} />
      </Split>
    </>
  );
}
