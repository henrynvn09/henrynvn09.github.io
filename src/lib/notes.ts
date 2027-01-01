import { getCollection, type CollectionEntry } from 'astro:content';
import { SDLC_PHASES, PHASE_MAP, type SdlcPhaseId } from './phases';

export type NoteEntry = CollectionEntry<'notes'>;

export interface PhaseGroup {
  phase: (typeof SDLC_PHASES)[number];
  notes: NoteEntry[];
}

export async function getAllDiagramNotes(): Promise<NoteEntry[]> {
  const entries = await getCollection('notes');
  const phaseIndex = new Map<SdlcPhaseId, number>(
    SDLC_PHASES.map((phase, idx) => [phase.id, idx])
  );

  return entries.sort((a, b) => {
    const pDiff = (phaseIndex.get(a.data.phase) ?? 99) - (phaseIndex.get(b.data.phase) ?? 99);
    if (pDiff !== 0) return pDiff;
    return a.data.order - b.data.order;
  });
}

export async function getNotesGroupedByPhase(): Promise<PhaseGroup[]> {
  const notes = await getAllDiagramNotes();
  return SDLC_PHASES.map((phase) => ({
    phase,
    notes: notes.filter((n) => n.data.phase === phase.id),
  })).filter((group) => group.notes.length > 0);
}

export function getPhaseMeta(phaseId: SdlcPhaseId) {
  return PHASE_MAP[phaseId];
}

export function getNoteAnchor(note: NoteEntry): string {
  const parts = note.id.split('/');
  return parts[parts.length - 1] ?? note.id;
}

export function getNoteUrl(note: NoteEntry): string {
  return `/notes#${getNoteAnchor(note)}`;
}
