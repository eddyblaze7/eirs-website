import { Download } from 'lucide-react';
import type { ReactNode } from 'react';
import { site } from '../data/site.mjs';

const button = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-2.5 font-bold transition duration-200 hover:-translate-y-0.5 active:translate-y-0';
export const dark = `${button} bg-ink text-white hover:bg-teal`;
export const light = `${button} bg-white text-ink hover:bg-mark`;
export const textLink = 'font-semibold underline underline-offset-4 decoration-2 decoration-current/40 hover:decoration-current';

/** Opens the "You are about to download" prompt (DownloadDialog). */
export function DownloadButton({ small = false, look = dark }: { small?: boolean; look?: string }) {
  if (!site.downloadUrl) return <a className={look} href={`mailto:${site.email}?subject=EIRS%20free%20trial`}>Ask for the free trial</a>;
  return (
    <a className={small ? look.replace('min-h-12', 'min-h-11').replace('px-6', 'px-3 sm:px-4') + ' shrink-0' : look} href="/eirs/#download" data-download aria-haspopup="dialog">
      <Download size={19} aria-hidden /> {small ? <span className="sr-only sm:not-sr-only">Download</span> : 'Download EIRS for Windows'}
    </a>
  );
}

export function Hero({ title, lead, children }: { title: string; lead: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-sky">
      <Blobs className="absolute -right-24 -top-16 hidden w-[460px] md:block" />
      <div className="shell relative py-14 md:py-20">
        <h1 className="max-w-[17ch] text-[clamp(36px,5vw,60px)] font-extrabold leading-[1.03] tracking-[-0.03em]">{title}</h1>
        <p className="mt-5 max-w-[56ch] text-lg md:text-xl">{lead}</p>
        {children && <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">{children}</div>}
      </div>
    </section>
  );
}

export function Split({ title, text, id, children }: { title: string; text?: ReactNode; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="shell grid gap-x-16 gap-y-9 py-16 md:py-24 lg:grid-cols-[1fr_2fr]">
      <div>
        <h2 className="title">{title}</h2>
        {text && <div className="mt-4 text-soft">{text}</div>}
      </div>
      <div className="rise">{children}</div>
    </section>
  );
}

export function Steps({ items }: { items: [string, ReactNode][] }) {
  return (
    <ol className={`grid gap-8 md:gap-6 ${items.length === 4 ? 'md:grid-cols-4' : 'md:grid-cols-3'}`}>
      {items.map(([name, text], i) => (
        <li key={name} className="relative pl-16 md:pl-0">
          {i < items.length - 1 && <span aria-hidden className="absolute -bottom-9 left-[18px] top-4 w-2 bg-sky md:bottom-auto md:left-6 md:-right-8 md:top-[18px] md:h-2 md:w-auto" />}
          <span className="absolute left-0 top-0 grid size-11 place-items-center rounded-full bg-sky text-lg font-extrabold md:relative md:mb-4">{i + 1}</span>
          <h3 className="pt-2 text-xl font-bold leading-tight md:pt-0">{name}</h3>
          <p className="mt-2 text-soft">{text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="bg-mark">
      <div className="shell grid gap-x-16 gap-y-4 py-14 md:py-20 lg:grid-cols-[1fr_2fr]">
        <h2 className="title">{title}</h2>
        <div className="max-w-[62ch] space-y-3 text-lg">{children}</div>
      </div>
    </section>
  );
}

export function Rows({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="divide-y divide-line">
      {rows.map(([name, value]) => (
        <div key={name} className="grid gap-x-6 gap-y-1 py-4 first:pt-0 sm:grid-cols-[10em_1fr]">
          <dt className="font-bold">{name}</dt>
          <dd className="break-words text-soft">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A detail from site.mjs, or a clear mark when it is not known yet. */
export function Fill({ value, label }: { value: string | null; label: string }) {
  return value ? <>{value}</> : <span className="rounded-lg border-2 border-dashed border-ink bg-mark px-2 font-semibold text-ink">To be added: {label}</span>;
}

/** The linked discs of the company logo, at any length and angle. */
export function Blob({ x, y, d, r, n, turn = 0, fill }: { x: number; y: number; d: number; r: number; n: number; turn?: number; fill: string }) {
  const R = ((d / 2) ** 2 + n * n - r * r) / (2 * (r - n));
  const k = r / (r + R);
  const a = (d / 2) * k, b = (n + R) * k;
  const f = (v: number) => v.toFixed(2);
  return (
    <path
      d={`M${f(a)} ${f(-b)}A${f(R)} ${f(R)} 0 0 0 ${f(d - a)} ${f(-b)}A${r} ${r} 0 1 1 ${f(d - a)} ${f(b)}A${f(R)} ${f(R)} 0 0 0 ${f(a)} ${f(b)}A${r} ${r} 0 1 1 ${f(a)} ${f(-b)}Z`}
      transform={`translate(${x} ${y}) rotate(${turn})`}
      className={fill}
    />
  );
}

export function Blobs({ className = '', one = 'fill-aqua', two = 'fill-mist' }: { className?: string; one?: string; two?: string }) {
  const s = { d: 170, r: 48, n: 13 };
  return (
    <svg viewBox="0 0 470 460" aria-hidden className={className}>
      <Blob {...s} x={150} y={60} fill={one} /><Blob {...s} x={320} y={60} turn={90} fill={one} />
      <Blob {...s} x={64} y={145} fill={two} /><circle cx="405" cy="145" r="48" className={two} />
      <Blob {...s} x={150} y={230} turn={90} fill={one} /><circle cx="64" cy="315" r="48" className={two} />
      <Blob {...s} x={235} y={315} fill={two} /><Blob {...s} x={150} y={400} fill={one} />
    </svg>
  );
}
