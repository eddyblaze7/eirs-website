import { Files, FileStack, FileOutput, MessagesSquare, Search, TriangleAlert } from 'lucide-react';
import { DownloadButton, Hero, Note, Rows, Split, Steps, textLink } from '../components/ui';
import { site } from '../data/site.mjs';
import { Shot } from './Home';

const features = [
  { Icon: FileStack, name: 'Six kinds of files', text: 'PDF, Word (.docx), PowerPoint (.pptx), Excel (.xlsx), CSV and text files.' },
  { Icon: MessagesSquare, name: 'Follow-up questions', text: 'Go on with "and in 2024?". EIRS shows the full question it understood.' },
  { Icon: Files, name: 'One document or many', text: 'Answers come only from the documents you tick.' },
  { Icon: FileOutput, name: 'Word and PDF export', text: 'Save a chat with its questions, answers and sources.' },
  { Icon: Search, name: 'A search in your chats', text: 'Find an old question or answer by a word in it.' },
  { Icon: TriangleAlert, name: 'A sign for weak matches', text: 'EIRS tells you when the pages it found fit your question less well.' },
];

export default function Eirs() {
  return (
    <>
      <Hero title="EIRS finds the answer in your files and shows you where" lead="The Enterprise Intelligence Retrieval System looks for the passages that fit your question. A language model on your own computer then writes an answer from them.">
        <DownloadButton /><a href="/EIRS-manual.pdf" className={textLink}>Read the manual (PDF)</a>
      </Hero>

      <Split title="Three steps to a first answer">
        <Steps items={[
          ['Add your documents', 'Drag them into the window. EIRS makes its own copy and reads it, scanned pages in English included.'],
          ['Ask a question', 'Tick the documents you want to use and ask for a number, a reason, a list or a summary.'],
          ['Check the page', 'Click a source under the answer. Its page opens beside it, with the closest sentence marked in yellow.'],
        ]} />
      </Split>

      <Shot title="One window for reading, asking and checking" />

      <Split title="What you can do with it">
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {features.map(({ Icon, name, text }) => (
            <div key={name} className="flex gap-4">
              <Icon size={28} strokeWidth={1.8} className="mt-0.5 shrink-0 text-aqua" aria-hidden />
              <div><h3 className="text-xl font-bold leading-tight">{name}</h3><p className="mt-1.5 text-soft">{text}</p></div>
            </div>
          ))}
        </div>
      </Split>

      <Note title="Check before you quote">
        <p>EIRS can make mistakes, even when it names a page. The page beside the answer is there so that you can check it. Quote the original document, and follow the rules of your school, publisher or employer on the use of AI.</p>
        <p>EIRS is made and tested with English documents and questions. Other languages may give poorer answers.</p>
      </Note>

      <Split id="download" title="Will it run on your computer?" text={
        <>
          <p>An answer takes from less than a minute to several minutes. On a very old computer it can take more than ten.</p>
          <div className="mt-6"><DownloadButton /></div>
          <p className="mt-4 text-[15px]">Version {site.version}, {site.installerSize}, free for 30 days. Windows may warn about the installer, because it is not digitally signed yet. <a href="/help/#install" className="underline">What to do then</a></p>
          {site.downloadUrl && <noscript><p className="mt-3"><a href={site.downloadUrl} className="font-bold underline">Download the setup file</a></p></noscript>}
        </>
      }>
        <Rows rows={[
          ['Windows', '64-bit Windows 10 or 11'],
          ['Processor', '64-bit Intel or AMD, best from about 2013 or later. Older ones, from about 2010, also work, but answers take about three times as long.'],
          ['Memory', '8 GB or more. With less, EIRS can be very slow or may not start.'],
          ['Free disk space', 'About 5 GB'],
          ['Internet', 'Once, to get the models (3.8 GB). You can also copy them from a USB stick.'],
        ]} />
      </Split>
    </>
  );
}
