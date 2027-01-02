import type { ReactNode } from 'react';
import { dark, Hero } from '../components/ui';
import agreement from '../data/agreement.txt?raw';
import { site } from '../data/site.mjs';

const Doc = ({ title, children }: { title: string; children: ReactNode }) => (
  <article className="shell py-14 md:py-20 [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_li]:max-w-[62ch] [&_p+p]:mt-3 [&_p]:max-w-[66ch] [&_ul]:my-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6">
    <h1 className="mb-6 text-[clamp(36px,5vw,56px)] font-extrabold leading-[1.05] tracking-[-0.03em]">{title}</h1>
    {children}
  </article>
);

export function Privacy() {
  return (
    <Doc title="Privacy">
      <h2>In EIRS</h2>
      <p>Your documents, questions and answers stay on your computer. EIRS does not send them to us or to anyone else.</p>
      <p>EIRS uses the internet the first time it starts, to download its two models from Hugging Face, unless you take them from a folder. Hugging Face then sees your internet address, as with any download.</p>
      <h2>On this website</h2>
      <p>We set no cookies, and we use no advertising or visitor statistics. The company that hosts this website, Cloudflare, handles your internet address to show you the pages and to protect the site. The setup file comes from GitHub, which sees your internet address when you download it.</p>
      <h2>When you write to us or buy a license</h2>
      <p>We keep your name, email address, computer code, license key and order. We use them only to deliver the license, tell you when it ends, give support and keep our accounts.</p>
      <p>For a Student license we also ask for a picture of your student ID. We use it only to check that you are a student, and delete it after that. Our email is with Gmail, a service of Google.</p>
      <h2>Your questions</h2>
      <p>To see, correct or remove what we keep about you, write to <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </Doc>
  );
}

/** The same text as in the installer. Replace src/data/agreement.txt when the agreement changes. */
export function Agreement() {
  const blocks = agreement.replace(/\r/g, '').trim().split(/\n\s*\n+/).slice(1).map((b) => b.trim());
  return (
    <Doc title="EIRS license agreement">
      {blocks.map((b, i) =>
        /^\d+\. [A-Z ,]+$/.test(b) ? <h2 key={i}>{b.replace(/^(\d+\. .)(.*)$/, (_, a: string, c: string) => a + c.toLowerCase())}</h2>
        : b.startsWith('- ') ? <ul key={i}>{b.split(/\n- /).map((l) => <li key={l}>{l.replace(/^- /, '')}</li>)}</ul>
        : <p key={i}>{b}</p>)}
    </Doc>
  );
}

export function NotFound() {
  return <Hero title="This page does not exist" lead="The address may be old or mistyped."><a className={dark} href="/">Go to the first page</a></Hero>;
}
