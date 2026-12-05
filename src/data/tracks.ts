// CV tracks. The public PDFs use `hybrid`; `npm run cv:tracks` also exports the other two
// (see README). A track changes the profile, the projects shown and the order of skill groups;
// every fact still comes from the same locale files.
export const tracks = ['hybrid', 'ai-ml', 'software-db'] as const;
export type Track = (typeof tracks)[number];

type SkillId = 'ai' | 'data' | 'databases' | 'programming' | 'tools';

export const trackConfig: Record<Track, { projects: string[]; skills: SkillId[] }> = {
  hybrid: {
    projects: ['bone-fracture-classification', 'sada', 'cataract-classification', 'install-from-video'],
    skills: ['ai', 'databases', 'programming', 'data', 'tools'],
  },
  'ai-ml': {
    projects: ['bone-fracture-classification', 'cataract-classification', 'sada', 'hand-signal-classification'],
    skills: ['ai', 'data', 'programming', 'databases', 'tools'],
  },
  'software-db': {
    projects: ['sada', 'install-from-video', 'bone-fracture-classification'],
    skills: ['databases', 'programming', 'tools', 'data', 'ai'],
  },
};

/** The track of this build: CV_TRACK=ai-ml|software-db, otherwise hybrid. */
export const currentTrack = (): Track => {
  const t = process.env.CV_TRACK as Track | undefined;
  return t && tracks.includes(t) ? t : 'hybrid';
};
