import { CircleCheck, FileText, Search } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

// Questions, answers and sentences from the sample report that is also in the pictures of EIRS.
const page = [
  { id: 'rain', text: 'The rains began on 14 March in 2024 and on 2 April in 2025.' },
  { id: 'season', text: 'The late start in 2025 shortened the growing season by about three weeks.' },
  { id: 'harvest', text: 'The average harvest was 1.9 tonnes per hectare in 2025, down from 2.3 tonnes per hectare in 2024.' },
  { id: 'cause', text: 'Farmers named the late rain as the main cause of the fall, followed by the price of fertiliser.' },
];
const chats = [
  { ask: 'What was the harvest in 2025?', answer: 'The average harvest in 2025 was 1.9 tonnes per hectare, down from 2.3 tonnes per hectare in 2024.', from: 'harvest' },
  { ask: 'Why did it fall?', answer: 'Farmers named the late rain as the main cause, followed by the price of fertiliser.', from: 'cause' },
  { ask: 'When did the rains begin?', answer: 'The rains began on 2 April in 2025. In 2024 they began on 14 March.', from: 'rain' },
];

export default function Demo() {
  const [pick, setPick] = useState(0);
  const [shown, setShown] = useState(999);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const chat = chats[pick];
  const done = shown >= chat.answer.length;

  const ask = (i: number) => {
    clearInterval(timer.current);
    setPick(i);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setShown(999);
    setShown(0);
    timer.current = setInterval(() => setShown((n) => n + 2), 28);
  };
  useEffect(() => { if (done) clearInterval(timer.current); }, [done]);
  useEffect(() => () => clearInterval(timer.current), []);

  const line = (id: string) => {
    const s = page.find((p) => p.id === id)!;
    const on = done && chat.from === id;
    return <span key={id} className={on ? 'grow bg-linear-to-r from-mark to-mark bg-no-repeat [background-size:100%_100%] [box-decoration-break:clone]' : ''}>{s.text} </span>;
  };

  return (
    <div className="relative">
      <div className="grid overflow-hidden rounded-3xl bg-white shadow-[0_30px_70px_-25px_rgb(12_36_48/.6)] sm:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col bg-ink p-5 text-white sm:p-6">
          <p className="flex items-center gap-2 text-[15px] font-semibold text-mist"><Search size={17} aria-hidden /> Try it: pick a question</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {chats.map((c, i) => (
              <button key={c.ask} type="button" aria-pressed={i === pick} onClick={() => ask(i)} className="min-h-11 rounded-full border border-white/30 px-3.5 py-1.5 text-left text-[15px] leading-tight transition-colors hover:bg-white/10 aria-pressed:border-mark aria-pressed:bg-mark aria-pressed:font-bold aria-pressed:text-ink">{c.ask}</button>
            ))}
          </div>
          {/* The hidden copy keeps the height steady while the answer is typed. */}
          <div className="mt-5 grid flex-1 content-start">
            <p aria-hidden className="invisible col-start-1 row-start-1 min-h-[8.2em] text-lg leading-snug">{chat.answer}</p>
            <p className="col-start-1 row-start-1 text-lg leading-snug" aria-live="polite" aria-busy={!done}>{done ? chat.answer : chat.answer.slice(0, shown)}{!done && <span aria-hidden className="ml-0.5 inline-block h-5 w-2 translate-y-1 bg-mark" />}</p>
          </div>
          <p className={`mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px] transition-opacity ${done ? '' : 'opacity-0'}`}>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-bold text-ink"><FileText size={15} aria-hidden /> Maize report, page 2</span>
            <span className="inline-flex items-center gap-1.5 text-mist"><CircleCheck size={16} aria-hidden /> Strong match</span>
          </p>
        </div>
        <div className="p-5 text-[15px] leading-relaxed sm:p-6">
          <p className="text-sm text-soft">Maize report, page 2 of 3</p>
          <h3 className="mt-3 font-bold text-teal">3 Rainfall</h3>
          <p className="mt-1">{line('rain')}{line('season')}</p>
          <h3 className="mt-4 font-bold text-teal">4 Harvest</h3>
          <p className="mt-1">{line('harvest')}{line('cause')}</p>
        </div>
      </div>
      <p className="mt-3 text-[15px]">An example with a sample report. In EIRS you ask your own documents, and an answer takes longer.</p>
    </div>
  );
}
