import {
  Blocks, Bot, Braces, BookOpen, Database, FileSpreadsheet, LayoutTemplate, Network, Radio, Server, ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { techStack, type Locale } from "@/lib/content";

const icons: Record<(typeof techStack)[number]["id"], LucideIcon> = {
  languages: Braces,
  retrieval: BookOpen,
  backend: Network,
  design: Blocks,
  frontend: LayoutTemplate,
  storage: Database,
  access: FileSpreadsheet,
  auth: ShieldCheck,
  messaging: Radio,
  robotics: Bot,
  deployment: Server,
};

export function TechnologyStack({ locale, title }: { locale: Locale; title: string }) {
  return (
    <section id="stack" aria-labelledby="stack-heading" className="shell section">
      <h2 className="section-title" id="stack-heading">{title}</h2>
      <div className="grid gap-x-10 md:grid-cols-2 lg:gap-x-16">
        {techStack.map((group) => {
          const Icon = icons[group.id];
          return (
            <div key={group.id} className="flex items-start gap-3.5 border-t border-line py-5">
              <Icon size={22} aria-hidden strokeWidth={1.7} className="mt-0.5 shrink-0 text-accent" />
              <div>
                <h3 className="text-base font-semibold tracking-tight">{group[locale]}</h3>
                <ul className="mt-2.5 flex flex-wrap gap-1.5 text-sm text-muted">
                  {group.tools.map((tool) => (
                    <li key={tool} className="rounded bg-mist px-2.5 py-1">{tool}</li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
