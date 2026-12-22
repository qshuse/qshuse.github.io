import { ArrowUpRight, Monitor, Server, Workflow } from "lucide-react";
import { nimbusComponents, nimbusStack, profile, type dictionaries, type Locale } from "@/lib/content";

const icons = { NimbusClient: Monitor, Nimbus: Server, NimbusWorker: Workflow };

type ResearchCopy = (typeof dictionaries)[Locale]["research"];

export function PersonalResearch({ copy, locale }: { copy: ResearchCopy; locale: Locale }) {
  return (
    <section id="research" className="section shell border-t border-line" aria-labelledby="research-heading">
      <h2 className="section-title" id="research-heading">{copy.title}</h2>
      <article id="nimbus" aria-labelledby="nimbus-heading" className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <h3 id="nimbus-heading" className="text-3xl font-bold tracking-tight text-link">Nimbus</h3>
          <p className="mt-2 text-lg font-semibold text-balance">{copy.subtitle}</p>
          <p className="prose mt-3">{copy.overview}</p>
          <div className="mt-6 border-l-2 border-accent pl-4">
            <h4 className="font-semibold text-pretty">{copy.question}</h4>
            <p className="prose mt-2">{copy.finding}</p>
          </div>
        </div>
        <div>
          <div className="divide-y divide-line">
          {nimbusComponents.map(({ repo, name }) => {
            const Icon = icons[repo];
            return (
              <div key={repo} className="py-5 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="flex items-center gap-2.5 text-base font-semibold sm:text-lg">
                    <Icon size={21} strokeWidth={1.7} className="text-accent" aria-hidden />
                    {name}
                  </h4>
                  <a className="social py-1 text-sm font-medium" href={`${profile.github}/${repo}`}
                    aria-label={`GitHub · ${name}`}>
                    GitHub <ArrowUpRight size={16} aria-hidden />
                  </a>
                </div>
                <p className="prose mt-2">{copy.components[repo]}</p>
              </div>
            );
          })}
          </div>
          <div className="mt-6 border-t border-line pt-6">
            <h4 className="text-base font-semibold sm:text-lg">{copy.stackTitle}</h4>
            <dl className="mt-4 grid gap-3 sm:grid-cols-[10rem_1fr] sm:gap-x-4">
              {nimbusStack.map((group) => (
                <div key={group.id} className="contents">
                  <dt className="pt-1 text-sm font-medium text-muted">{group[locale]}</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-1.5">
                      {group.tools.map((tool) => <li className="tech-tag" key={tool}>{tool}</li>)}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </article>
    </section>
  );
}
