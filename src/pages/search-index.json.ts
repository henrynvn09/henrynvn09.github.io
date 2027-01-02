import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getAllDiagramNotes, getNoteUrl } from '../lib/notes';
import { getProjects } from '../lib/github';
import { PHASE_MAP } from '../lib/phases';

export const GET: APIRoute = async () => {
  const [notes, archEntries, projects] = await Promise.all([
    getAllDiagramNotes(),
    getCollection('architecture'),
    getProjects(),
  ]);

  const noteItems = notes.map((note) => {
    const phase = PHASE_MAP[note.data.phase];
    return {
      type: 'note' as const,
      title: note.data.title,
      subtitle: `${phase.step} ${phase.shortLabel}`,
      description: note.data.description,
      url: getNoteUrl(note),
      external: false,
      keywords: [
        phase.label,
        note.data.diagramType,
        ...note.data.tags,
        ...note.data.tools,
      ],
    };
  });

  const archItems = archEntries
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => ({
      type: 'arch' as const,
      title: entry.data.title,
      subtitle: `Arch ${entry.data.step}`,
      description: entry.data.decisionUnlocked,
      url: `/notes/architecture#${entry.id}`,
      external: false,
      keywords: [
        'architecture',
        'system design',
        entry.data.shortTitle,
        entry.data.description,
        ...entry.data.tags,
      ],
    }));

  const projectItems = projects.map((project) => ({
    type: 'project' as const,
    title: project.title,
    subtitle: project.language ?? 'GitHub',
    description: project.description,
    url: project.writeupUrl ?? project.githubUrl,
    external: !project.writeupUrl,
    keywords: [
      project.repo,
      project.language ?? '',
      ...project.tags,
      project.featured ? 'featured' : '',
      project.archived ? 'archived' : '',
    ].filter(Boolean),
  }));

  return new Response(JSON.stringify([...noteItems, ...archItems, ...projectItems]), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
