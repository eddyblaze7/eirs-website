import { GraduationCap, LockKeyhole, WifiOff } from 'lucide-react';
import type { ReactNode } from 'react';
import { Blobs, DownloadButton, light, Split, textLink } from '../components/ui';
import { services } from '../data/services.mjs';
import { site } from '../data/site.mjs';

const uses = [
  { Icon: GraduationCap, name: 'Students and researchers', text: 'Put your articles, reports and interview notes in one place. Ask what a study found, how many people it interviewed, or which weaknesses the author names.' },
  { Icon: WifiOff, name: 'Teams with poor internet', text: 'EIRS needs the internet once, to get its language models. Colleagues can copy those from a USB stick instead of downloading them again.' },
  { Icon: LockKeyhole, name: 'Offices with private files', text: 'EIRS does not send your documents, questions or answers to us or to anyone else. Everything is kept on the computer you use.' },
];

export default function Home({ demo }: { demo?: ReactNode }) {
  return (
    <>
      <section className="overflow-hidden bg-sky">
        <div className="shell grid items-center gap-x-12 gap-y-10 py-12 md:py-16 lg:grid-cols-[1fr_1.35fr] lg:py-20">
          <div>
            <h1 className="text-[clamp(38px,4.6vw,60px)] font-extrabold leading-[1.02] tracking-[-0.03em]">Ask your documents. See the page behind the answer.</h1>
            <p className="mt-5 max-w-[52ch] text-lg">EIRS reads your PDF, Word, Excel and PowerPoint files and answers questions about them. It runs on your own Windows computer, so your documents stay there and you can work without internet.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"><DownloadButton /><a href="/eirs/" className={textLink}>See how EIRS works</a></div>
            <p className="mt-4 text-[15px]">Free for 30 days. Then {site.studentPrice} for students or {site.researcherPrice} for researchers.</p>
          </div>
          {demo}
        </div>
      </section>

      <Split title="For work where the source matters">
        <div className="grid gap-8 md:grid-cols-3">
          {uses.map(({ Icon, name, text }) => (
            <article key={name}>
              <Icon size={34} strokeWidth={1.8} className="text-aqua" aria-hidden />
              <h3 className="mt-4 text-xl font-bold leading-tight">{name}</h3>
              <p className="mt-2 text-soft">{text}</p>
            </article>
          ))}
        </div>
      </Split>

      <Shot title="A question, its answer and its page, side by side" />

      <section className="bg-teal text-white">
        <div className="shell grid items-center gap-x-20 gap-y-10 py-16 md:grid-cols-[2fr_3fr] md:py-24">
          <Blobs className="rise w-56 md:w-full md:max-w-[380px]" two="fill-sky" />
          <div>
            <h2 className="title">{site.company}, the company behind EIRS</h2>
            <p className="mt-5 max-w-[62ch] text-lg">We are a registered business in Accra, Ghana. We build custom software, automate repetitive work, and develop private AI tools that help teams find and use information in their own documents.</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">{services.map((s) => <li key={s.name} className="rounded-full bg-deep px-4 py-1.5 font-semibold">{s.name}</li>)}</ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"><a href="/services/" className={light}>See our services</a><a href="/contact/" className={textLink}>Contact us</a></div>
          </div>
        </div>
      </section>
    </>
  );
}

export function Shot({ title }: { title: string }) {
  return (
    <section className="bg-ink text-white">
      <div className="shell py-16 md:py-24">
        <h2 className="title max-w-[22ch]">{title}</h2>
        <img src="/img/window.webp" width="1276" height="720" loading="lazy" className="rise mt-9 aspect-[7/8] w-full rounded-2xl object-cover object-[39.6%_0] sm:aspect-auto" alt="The EIRS window: chats and documents on the left, an answer with its sources in the middle, and the source page with a marked sentence on the right" />
        <p className="mt-4 text-[15px] text-white/75">EIRS with a sample report.</p>
      </div>
    </section>
  );
}
