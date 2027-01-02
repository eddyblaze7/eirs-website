import { BookOpen, ChevronDown } from 'lucide-react';
import { dark, Hero, Note, Split, Steps } from '../components/ui';
import { site } from '../data/site.mjs';

const faq = [
  ['Does EIRS need internet?', 'Only once, to get the models. You can also copy them from a USB stick.'],
  ['Can other people see my documents?', 'EIRS does not send them anywhere. People who can use your Windows account can open them, so use a password if you share the computer.'],
  ['Does EIRS learn from my documents?', 'No. The models do not change. EIRS looks things up in your documents each time you ask.'],
  ['The answer is wrong or misses something. What can I do?', 'Tick only the right document. Ask one thing at a time, with words from the document. You can also raise the number of passages in the settings.'],
  ['EIRS is slow. What helps?', 'Close other programs. In the settings, choose short answers and 1 or 2 passages.'],
  ['Why does EIRS not read my .doc, .ppt or .xls file?', 'It reads only the newer kinds. Open the file in Word, PowerPoint or Excel and save it as .docx, .pptx or .xlsx.'],
  ['EIRS says "Check the date". Why?', 'The date of your computer is wrong. Set the right date in Windows and start EIRS again.'],
  ['What happens when my license key ends?', 'EIRS warns you 14 days before, and gives you 7 extra days after. Then you can still read and export your chats, but you need a new key to ask questions and add documents.'],
  ['Can I use one license on two computers?', 'No, each license is for one computer. If you move to a new one, send us its code and we send you a new key.'],
  ['How do I install a new version?', 'Close EIRS and open the new installer. Your documents, chats, models and license stay. New versions are included while your key is valid.'],
];

export default function Help() {
  return (
    <>
      <Hero title="Help with EIRS" lead="The manual explains every button in 21 pages. In EIRS, press F1 to open it.">
        <a className={dark} href="/EIRS-manual.pdf"><BookOpen size={19} aria-hidden /> Open the manual (PDF)</a>
      </Hero>

      <Split id="install" title="Install EIRS">
        <Steps items={[
          ['Open the installer', <>You do not need to be an administrator. Windows may show "Windows protected your PC", because our installer is not digitally signed yet. If you got the file from this website, click <b>More info</b>, then <b>Run anyway</b>.</>],
          ['Accept the agreement', <>Read the license agreement. If you accept it, click <b>I Agree</b> and wait until the files are copied.</>],
          ['Get the models', <>Start EIRS and click <b>Download</b>. The models take 3.8 GB. If the connection breaks, the download goes on later where it stopped.</>],
        ]} />
      </Split>

      <section className="bg-sky/20">
        <div className="shell grid gap-x-16 gap-y-9 py-16 md:py-24 lg:grid-cols-2">
          <div>
            <h2 className="title">Slow or costly internet?</h2>
            <p className="mt-4">One person downloads the models, and the others copy them.</p>
            <img src="/img/models.webp" width="518" height="236" loading="lazy" className="mt-6 rounded-2xl shadow-lg" alt="The first start of EIRS, with the buttons Use a folder on this computer and Download" />
          </div>
          <ol className="list-decimal space-y-4 pl-6 marker:font-bold">
            <li>On the computer that has the models, press the Windows key and R together.</li>
            <li>Type <code className="break-all rounded bg-white px-1.5 py-0.5 text-[15px]">%LOCALAPPDATA%\ragGui</code> and press Enter.</li>
            <li>Copy the folder <b>models</b> to a USB stick with at least 4 GB free.</li>
            <li>Put the stick in the new computer and start EIRS there.</li>
            <li>Click <b>Use a folder on this computer</b> and choose the folder <b>models</b> on the stick.</li>
          </ol>
        </div>
      </section>

      <Split id="questions" title="Common questions">
        <div className="divide-y divide-line">
          {faq.map(([q, a]) => (
            <details key={q} name="faq" className="group">
              <summary className="flex list-none items-center gap-4 py-4 text-lg font-bold transition-colors hover:text-teal"><span className="flex-1">{q}</span><ChevronDown className="shrink-0 text-aqua transition-transform duration-200 group-open:rotate-180" aria-hidden /></summary>
              <p className="max-w-[62ch] pb-5 text-soft">{a}</p>
            </details>
          ))}
        </div>
      </Split>

      <Note title="Still stuck?">
        <p>Write to <a className="break-all underline" href={`mailto:${site.email}?subject=Help%20with%20EIRS`}>{site.email}</a>. Tell us your version of EIRS, what you did and the words of the message, or add a picture of it. Please do not send private documents. We do not need them to help you.</p>
      </Note>
    </>
  );
}
