"use client";

import { useState } from "react";
import {
  Layers, ShieldCheck, Workflow, Radio, ChevronRight, Network, Boxes, Database,
  Settings2, UserRound, BadgeCheck, LayoutGrid, MousePointerClick, FileText,
  ClipboardList, ListChecks, History, Cable, Activity, RadioTower, Monitor,
  Server, Package, Container, GitBranch, HardDrive, Folder, Braces, List, Hash,
  type LucideIcon,
} from "lucide-react";
import type { Skill } from "@/lib/content";
import { TechList } from "./tech-list";

const graphics: Record<Skill["id"], LucideIcon[]> = {
  architecture: [Layers, Network, Boxes, Settings2, Database],
  access: [ShieldCheck, UserRound, BadgeCheck, LayoutGrid, MousePointerClick],
  workflow: [Workflow, FileText, ClipboardList, ListChecks, History],
  stream: [Radio, Cable, Activity, RadioTower, Monitor],
  hosting: [Server, GitBranch, Package, Container, HardDrive],
  data: [Database, Folder, Braces, List, Hash],
};

export function Expertise({ cards, title }: { cards: Skill[]; title: string }) {
  const [index, setIndex] = useState(0);
  const active = cards[index];
  return (
    <div className="expertise">
      <div role="group" aria-label={title} className="grid grid-cols-2 gap-2 md:grid-cols-1 md:gap-3">
        {cards.map((item, i) => {
          const Icon = graphics[item.id][0];
          return (
            <button key={item.id} type="button" className="topic" aria-pressed={index === i}
              aria-controls="skill-detail" onClick={() => setIndex(i)}>
              <Icon size={25} strokeWidth={1.7} />
              <span>{item.title}<span className="mt-1 hidden text-xs font-normal text-muted md:block">{item.topic}</span></span>
              <ChevronRight className="ml-auto hidden md:block" size={18} />
            </button>
          );
        })}
      </div>
      <div id="skill-detail" aria-live="polite" aria-atomic="true" className="skill-detail">
        <ul className="diagram" key={active.id}>
          {active.diagram.map((label, i) => {
            const Icon = graphics[active.id][i + 1];
            return <li key={label}><Icon size={21} strokeWidth={1.7} />{label}</li>;
          })}
        </ul>
        <div>
          <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{active.heading}</h3>
          <p className="prose mt-4">{active.purpose}</p>
          <p className="prose mt-3">{active.application}</p>
          <TechList tools={active.tools} />
        </div>
      </div>
    </div>
  );
}
