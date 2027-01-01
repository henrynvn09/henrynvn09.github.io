export type SdlcPhaseId =
  | 'discovery'
  | 'system-design'
  | 'implementation'
  | 'testing-ops'
  | 'retrospective';

export interface SdlcPhaseMeta {
  id: SdlcPhaseId;
  step: string;
  label: string;
  shortLabel: string;
  summary: string;
  audience: 'PM' | 'SWE' | 'Both';
}

export const SDLC_PHASES: SdlcPhaseMeta[] = [
  {
    id: 'discovery',
    step: '01',
    label: 'Discovery & Strategy',
    shortLabel: 'Discovery',
    summary: 'Align on user pain points, prioritize bets, and map product outcomes before writing specs.',
    audience: 'PM',
  },
  {
    id: 'system-design',
    step: '02',
    label: 'System Design',
    shortLabel: 'System Design',
    summary: 'Define architecture boundaries, service interactions, data schemas, and state transitions.',
    audience: 'Both',
  },
  {
    id: 'implementation',
    step: '03',
    label: 'Implementation',
    shortLabel: 'Implementation',
    summary: 'Clarify branching logic, domain types, Git workflows, and data processing pipelines.',
    audience: 'SWE',
  },
  {
    id: 'testing-ops',
    step: '04',
    label: 'Testing & Ops',
    shortLabel: 'Testing & Ops',
    summary: 'Document infrastructure topology, request observability, and incident response playbooks.',
    audience: 'SWE',
  },
  {
    id: 'retrospective',
    step: '05',
    label: 'Retrospective & Planning',
    shortLabel: 'Planning & Retro',
    summary: 'Track delivery timelines, sprint velocity, and root-cause metrics across releases.',
    audience: 'PM',
  },
];

export const PHASE_MAP: Record<SdlcPhaseId, SdlcPhaseMeta> = Object.fromEntries(
  SDLC_PHASES.map((phase) => [phase.id, phase])
) as Record<SdlcPhaseId, SdlcPhaseMeta>;
