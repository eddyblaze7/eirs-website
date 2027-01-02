import { Building2, Check, GraduationCap, Microscope } from 'lucide-react';
import { DownloadButton, Fill, Hero, Note, Split, Steps } from '../components/ui';
import { site } from '../data/site.mjs';

const card = 'flex flex-col rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1.5 md:p-8';
const List = ({ items }: { items: string[] }) => (
  <ul className="mt-6 space-y-3">{items.map((i) => <li key={i} className="flex gap-3"><Check size={20} strokeWidth={3} className="mt-1 shrink-0 text-aqua" aria-hidden />{i}</li>)}</ul>
);

export default function Price() {
  return (
    <>
      <Hero title="Free for 30 days, then choose your license" lead="EIRS comes in two packages, Student and Researcher. Both have the same features. Nothing renews by itself, so you only pay when you choose to.">
        <DownloadButton />
      </Hero>

      <section className="shell pt-16 md:pt-24">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr_1fr]">
          <article className={`${card} border-2 border-line`}>
            <h2 className="flex items-center gap-3 text-xl font-bold"><GraduationCap size={28} className="text-aqua" aria-hidden />EIRS Student</h2>
            <p className="mt-5 text-5xl font-extrabold tracking-tight">{site.studentPrice}</p><p className="mt-1 text-lg font-semibold">for {site.studentPeriod}</p>
            <List items={['For your studies, not for paid work', 'One person, on one computer', 'New versions while your key is valid', 'We ask for a picture of a valid student ID']} />
          </article>
          <article className={`${card} bg-teal text-white [&_svg]:text-mark`}>
            <h2 className="flex items-center gap-3 text-xl font-bold"><Microscope size={28} aria-hidden />EIRS Researcher</h2>
            <p className="mt-5 text-5xl font-extrabold tracking-tight md:text-6xl">{site.researcherPrice}</p><p className="mt-1 text-lg font-semibold">for {site.researcherPeriod}</p>
            <List items={['For research and your own work, paid work included', 'One person, on one computer', 'New versions while your key is valid']} />
          </article>
          <article className={`${card} border-2 border-line`}>
            <h2 className="flex items-center gap-3 text-xl font-bold"><Building2 size={28} className="text-aqua" aria-hidden />Organisations</h2>
            <p className="mt-5 text-5xl font-extrabold tracking-tight">Ask us</p>
            <p className="mt-6">To give EIRS to staff, members or students, you need a license for organisations. Tell us how many computers you have.</p>
            <p className="mt-auto pt-6"><a className="break-all font-bold underline underline-offset-4" href={`mailto:${site.email}?subject=EIRS%20for%20an%20organisation`}>{site.email}</a></p>
          </article>
        </div>
        <p className="mt-7 max-w-[62ch] font-semibold">You install the same program for both. Your license key decides whether EIRS opens as Student or as Researcher.</p>
      </section>

      <Split title="How to buy a license">
        <Steps items={[
          ['Send your code', <>Click the trial button at the top of EIRS, choose Student or Researcher, then click <b>Write email</b>. The message already has the code of your computer. Add your name, and for Student a picture of your student ID.</>],
          ['Pay', <>Pay by <Fill value={site.payment} label="way to pay" />. Our reply gives you the number and the name to pay to.</>],
          ['Paste your key', <>We send you a license key by email. Paste it in EIRS and click <b>Activate</b>. EIRS then shows Student or Researcher at the top. You do not need internet for this step.</>],
        ]} />
      </Split>
      <div className="shell"><hr className="border-line" /></div>
      <Split title="When your key ends">
        <Steps items={[
          ['14 days before', 'EIRS starts to warn you. If you renew early, you lose no days: the new time starts after your last day.'],
          ['7 extra days', 'EIRS keeps working for a week after the last day.'],
          ['After that', 'You can still read and export your chats. To ask questions and add documents, you need a new key.'],
        ]} />
      </Split>

      <Note title="Payments are final">
        <p>You can try everything before you buy, so we do not give refunds. The rights that the law gives you stay the same. Please test EIRS with your own documents first, on the computer you want to use. The full terms are in the <a href="/agreement/" className="underline">license agreement</a>.</p>
      </Note>
    </>
  );
}
