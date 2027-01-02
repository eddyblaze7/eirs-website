import { AppWindow, BrainCircuit, Presentation, Workflow } from 'lucide-react';
import { dark, Hero, light, Split, Steps } from '../components/ui';
import { services } from '../data/services.mjs';
import { site } from '../data/site.mjs';

const icons = [AppWindow, Workflow, BrainCircuit, Presentation];
const clients = ['Small businesses', 'Entrepreneurs', 'Professional firms', 'Corporate and operational teams', 'Digital marketing agencies', 'Schools and training centres'];

export default function Services() {
  return (
    <>
      <Hero title="Software and training for the way you work" lead="Besides EIRS, we build custom software, automate repetitive work, develop private AI tools and train teams. Each project starts from the problem you have today.">
        <a className={dark} href={`mailto:${site.email}?subject=A%20project%20for%20Edd%20Innovation%20Solutions`}>Discuss your project</a>
      </Hero>

      <Split title="What we do">
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {services.map((s, i) => {
            const Icon = icons[i % icons.length];
            return (
              <article key={s.name}>
                <Icon size={34} strokeWidth={1.8} className="text-aqua" aria-hidden />
                <h3 className="mt-3 text-xl font-bold">{s.name}</h3>
                <p className="mt-2 font-semibold">{s.need}</p>
                <p className="mt-1.5 text-soft">{s.offer}</p>
              </article>
            );
          })}
        </div>
      </Split>

      <div className="shell"><hr className="border-line" /></div>
      <Split title="How we work together" text="We agree the scope and the costs in writing before we build anything.">
        <Steps items={[
          ['Understand', 'We walk through your current process, its data, and where delays or manual work occur.'],
          ['Agree', 'The quote states what you get, when, the support terms and any third-party costs.'],
          ['Build and test', 'We build what we agreed and test it.'],
          ['Hand over', 'You get the finished work, ready for your team to use.'],
        ]} />
      </Split>

      <section className="bg-teal text-white">
        <div className="shell grid gap-x-20 gap-y-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <h2 className="title">Led by Edmund Amarh</h2>
            <p className="mt-5 text-lg">Edmund is the founder and technology consultant of Edd Innovation Solutions. The work brings together Python software development, business process automation and AI engineering, and includes teaching programming through practical projects.</p>
            <p className="mt-8"><a className={light} href="/contact/">Contact us</a></p>
          </div>
          <div>
            <h3 className="text-xl font-bold">We work with</h3>
            <ul className="mt-5 flex flex-wrap gap-2.5">{clients.map((c) => <li key={c} className="rounded-full bg-deep px-4 py-1.5 font-semibold">{c}</li>)}</ul>
          </div>
        </div>
      </section>
    </>
  );
}
