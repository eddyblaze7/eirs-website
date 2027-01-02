import { CircleCheck, Download, HardDrive, Monitor, ShieldAlert, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { site } from '../data/site.mjs';
import { dark, textLink } from './ui';

/** Asks before the setup file is downloaded. Every link with data-download opens it. */
export default function DownloadDialog() {
  const box = useRef<HTMLDialogElement>(null);
  const [started, setStarted] = useState(false);
  const [windows, setWindows] = useState(true);
  const url = site.downloadUrl as string | null;

  useEffect(() => {
    setWindows(/Windows/.test(navigator.userAgent));
    const ask = (e: MouseEvent) => {
      if (!(e.target instanceof Element) || !e.target.closest('[data-download]')) return;
      e.preventDefault();
      setStarted(false);
      box.current?.showModal();
    };
    document.addEventListener('click', ask);
    return () => document.removeEventListener('click', ask);
  }, []);

  if (!url) return null;
  const file = url.split('/').pop();
  const close = () => box.current?.close();
  return (
    <dialog
      ref={box}
      aria-labelledby="download-title"
      onClick={(e) => e.target === box.current && close()}
      className="pop m-auto w-[min(520px,calc(100vw-24px))] rounded-3xl bg-white p-0 text-ink shadow-2xl backdrop:bg-ink/60"
    >
      <div className="p-5 sm:p-8">
        <div className="flex items-start gap-4">
          <img src="/img/eirs.webp" width="56" height="56" alt="" className="size-14" />
          <h2 id="download-title" className="flex-1 text-2xl font-extrabold leading-tight tracking-tight">
            {started ? 'Your download is starting' : `Download EIRS ${site.version} for Windows?`}
          </h2>
          <button type="button" onClick={close} aria-label="Close" className="-mr-2 -mt-2 grid size-11 place-items-center rounded-full hover:bg-sky/25"><X size={21} /></button>
        </div>

        {started ? (
          <>
            <ol className="mt-5 list-decimal space-y-2 pl-5">
              <li>When the download is finished, open <b className="break-words">{file}</b>. It is usually in your Downloads folder.</li>
              <li>If Windows says that it protected your PC, click <b>More info</b>, then <b>Run anyway</b>.</li>
              <li>Accept the agreement and start EIRS. Your 30 free days begin when its main window opens.</li>
            </ol>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="/help/#install" onClick={close} className={dark}>See the steps</a>
              <a href={url} className={textLink}>Nothing happened? Try again</a>
            </div>
          </>
        ) : (
          <>
            <p className="mt-4">You are about to download the setup file of EIRS. It is free to try for 30 days.</p>
            <dl className="mt-5 rounded-2xl bg-sky/20 p-4">
              <div className="flex flex-wrap justify-between gap-x-4"><dt className="text-soft">File</dt><dd className="break-all font-bold">{file}</dd></div>
              <div className="mt-1.5 flex flex-wrap justify-between gap-x-4"><dt className="text-soft">Size</dt><dd className="font-bold">{site.installerSize}</dd></div>
              <div className="mt-1.5 flex flex-wrap justify-between gap-x-4"><dt className="text-soft">From</dt><dd className="font-bold">{new URL(url).hostname}</dd></div>
            </dl>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              <li className="flex gap-3"><Monitor size={20} className="mt-0.5 shrink-0 text-aqua" aria-hidden /><span>{windows ? 'You need 64-bit Windows 10 or 11 and 8 GB of memory.' : <b>This device does not seem to run Windows. EIRS works only on a Windows 10 or 11 computer.</b>}</span></li>
              <li className="flex gap-3"><HardDrive size={20} className="mt-0.5 shrink-0 text-aqua" aria-hidden /><span>Keep about 5 GB of disk space free. At the first start, EIRS gets its models (3.8 GB).</span></li>
              <li className="flex gap-3"><ShieldAlert size={20} className="mt-0.5 shrink-0 text-aqua" aria-hidden /><span>Windows may warn about the file, because it is not digitally signed yet.</span></li>
            </ul>
            <div className="sticky bottom-0 mt-3 flex gap-3 bg-white py-3">
              <a href={url} onClick={() => setStarted(true)} className={`${dark} flex-[1.5] whitespace-nowrap max-sm:px-3`}><Download size={19} aria-hidden /> Yes, download</a>
              <button type="button" onClick={close} className="min-h-12 flex-1 rounded-full border-2 border-ink px-3 font-bold hover:bg-sky/25">Cancel</button>
            </div>
            <p className="mt-1 text-sm text-soft"><CircleCheck size={15} className="mr-1.5 inline text-aqua" aria-hidden />Read the <a href="/agreement/" className="underline">license agreement</a> first if you like.</p>
          </>
        )}
      </div>
    </dialog>
  );
}
