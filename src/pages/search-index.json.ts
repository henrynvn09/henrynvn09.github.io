import type { APIRoute } from 'astro';
import { getAllDiagramNotes, getNoteUrl } from '../lib/notes';
import { getProjects } from '../lib/github';
import { PHASE_MAP } from '../lib/phases';

export const GET: APIRoute = async () => {
  const [notes, projects] = await Promise.all([getAllDiagramNotes(), getProjects()]);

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
        ...note.data.roles,
        ...note.data.tags,
        ...note.data.tools,
      ],
    };
  });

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

  return new Response(JSON.stringify([...noteItems, ...projectItems]), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
