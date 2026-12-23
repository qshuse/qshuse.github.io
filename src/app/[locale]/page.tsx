import { notFound } from "next/navigation";
import {
  ArrowRight, ArrowUp, BriefcaseBusiness, CalendarDays, Download, ArrowUpRight,
  GraduationCap, Layers, Mail, MapPin, type LucideIcon,
} from "lucide-react";
import { CopyEmail } from "@/components/copy-email";
import { Expertise } from "@/components/expertise";
import { TechnologyStack } from "@/components/technology-stack";
import { PersonalResearch } from "@/components/personal-research";
import { Navigation } from "@/components/navigation";
import { dictionaries, isLocale, profile } from "@/lib/content";

function DownloadCV({ label }: { label: string }) {
  return (
    <a className="button button-secondary" href={profile.cv} download="Tran_Thai_Quoc_Backend_Developer.pdf">
      <Download size={17} aria-hidden />{label}
    </a>
  );
}

function Fact({ icon: Icon, title, detail }: { icon: LucideIcon; title: string; detail: string }) {
  return (
    <div className="fact">
      <Icon aria-hidden size={34} strokeWidth={1.65} className="shrink-0 text-accent" />
      <div>
        <p className="font-semibold tracking-tight sm:text-lg">{title}</p>
        <p className="mt-1 text-sm text-muted">{detail}</p>
      </div>
    </div>
  );
}

export default async function PortfolioPage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { skip, hero, nav, skills, stack, experience, projects, research, education, contact } = dictionaries[locale];
  const period = `2024 – ${experience.present}`;

  return (
    <>
      <a className="skip-link" href="#main">{skip}</a>
      <Navigation locale={locale} nav={nav} />
      <main id="main">
        <section id="home" aria-labelledby="name">
          <div className="hero overflow-hidden">
            <div className="shell hero-inner">
              <div className="relative z-1">
                <p className="location flex items-center gap-2 text-sm text-muted">
                  <MapPin size={17} className="text-accent" />{hero.city}
                </p>
                <h1 id="name" className="hero-name">{profile.name}</h1>
                <p className="hero-role font-semibold text-accent">{hero.role}</p>
                <p className="hero-summary text-pretty text-muted">{hero.summary}</p>
                <div className="hero-actions flex flex-wrap gap-3">
                  <a href="#projects" className="button button-primary">{hero.projects}<ArrowRight size={18} /></a>
                  <DownloadCV label={contact.download} />
                </div>
              </div>
              <div className="facts">
                <Fact icon={BriefcaseBusiness} title="VNTT" detail={period} />
                <Fact icon={Layers} title={hero.systems} detail="MES · Open-RMF · FSM" />
                <Fact icon={GraduationCap} title={education.school} detail={`${education.major} · 2024`} />
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section bg-mist" aria-labelledby="skills-heading">
          <div className="shell">
            <h2 className="section-title" id="skills-heading">{skills.title}</h2>
            <Expertise {...skills} />
          </div>
        </section>

        <TechnologyStack locale={locale} title={stack} />

        <section id="experience" className="section shell border-t border-line" aria-labelledby="experience-heading">
          <h2 className="section-title" id="experience-heading">{experience.title}</h2>
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.6fr] lg:gap-16">
            <div>
              <h3 className="text-2xl font-bold text-accent">VNTT</h3>
              <p className="mt-1 text-sm text-muted">{experience.affiliation}</p>
              <p className="mt-4 flex items-center gap-2 text-sm font-medium"><CalendarDays size={17} />{period}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold">{experience.role}</h3>
              <p className="prose mt-3">{experience.collaboration}</p>
              <p className="prose mt-3">{experience.summary}</p>
            </div>
          </div>
        </section>

        <section id="projects" className="shell section border-t border-line" aria-labelledby="projects-heading">
          <h2 className="section-title" id="projects-heading">{projects.title}</h2>
          <ol className="timeline">
            {projects.items.map((project) => (
              <li key={project.id}>
                <article className="entry" id={project.id}>
                  <div>
                    <p className="period">{project.date} – {experience.present}</p>
                    <h3 className="mt-2 text-xl leading-snug font-semibold tracking-tight">{project.name}</h3>
                    <p className="project-role">{experience.roleLabel}: <span>{project.role}</span></p>
                    <p className="stack">{project.tools.join(", ")}</p>
                  </div>
                  <div className="prose">
                    <p className="project-context">{project.context}</p>
                    <p className="mt-3">{project.outcome}</p>
                    <p className="mt-2">{project.approach}</p>
                    <p className="mt-2">{project.implementation}</p>
                    {project.deployment && <p className="mt-2">{project.deployment}</p>}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <PersonalResearch copy={research} locale={locale} />

        <section id="contact" className="bg-mist" aria-labelledby="contact-heading">
          <div className="shell flex flex-wrap items-center justify-between gap-6 py-12 lg:py-16">
            <div>
              <h2 id="contact-heading" className="text-2xl font-semibold sm:text-3xl">{contact.title}</h2>
              <a className="mt-3 inline-block text-lg text-link hover:underline" href={`mailto:${profile.email}`}>{profile.email}</a>
              <div className="mt-4 flex gap-5 text-sm font-medium">
                <a href={profile.github} className="social">GitHub <ArrowUpRight size={16} /></a>
                {profile.linkedin && (
                  <a href={profile.linkedin} className="social">LinkedIn <ArrowUpRight size={16} /></a>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="button button-primary"><Mail size={17} />{contact.email}</a>
              <CopyEmail email={profile.email} label={contact.copy} copied={contact.copied} error={contact.copyError} />
              <DownloadCV label={contact.download} />
            </div>
          </div>
        </section>
      </main>
      <footer className="shell flex items-center justify-between gap-2 py-6 text-sm text-muted">
        <span>{profile.name}</span>
        <a href="#home" className="flex items-center gap-2 font-medium text-link">{contact.top}<ArrowUp size={16} /></a>
      </footer>
    </>
  );
}
