import type { Track } from './tracks';

// Every locale file must fill every field, so a missing translation fails `astro check`.
export interface Dict {
  name: string;
  meta: { title: string; description: string };
  title: string;
  tagline: string;
  nav: { about: string; experience: string; projects: string; education: string; skills: string; contact: string };
  about: string[];
  experience: { period: string; role: string; org: string; where: string; points: string[]; tags: string[] }[];
  education: { period: string; degree: string; org: string; notes: string[] }[];
  skills: { id: 'ai' | 'data' | 'databases' | 'programming' | 'tools'; group: string; items: string[] }[];
  languages: { name: string; level: string }[];
  // CV only. An empty list hides the section.
  // `project` names the project slug whose `cv:` line is shown under the entry (and not repeated under Projects).
  research: { title: string; authors: string; status: string; year: string; url?: string; project?: string }[];
  domains: { medical: string; clinical: string; agents: string; hardware: string; security: string };
  cv: {
    label: string;
    summary: Record<Track, string>; // one profile per CV track
    download: string;
    profile: string;
    location: string;
    experience: string;
    research: string;
    references: string;
    // Only Arabic has a second version of the CV (/ar/cv/identity/).
    quran?: { title: string; items: { title: string; where: string; when: string }[] };
    versions?: { label: string; ats: string; identity: string; identityTitle: string };
  };
  ui: {
    skip: string;
    sections: string;
    language: string;
    languages: string;
    contactBody: string;
    email: string;
    github: string;
    linkedin: string;
    code: string;
    notebook: string;
    areas: string;
    live: string;
    video: string;
    back: string;
    role: string;
    highlights: string;
    technologies: string;
    year: string;
    notFoundTitle: string;
    notFoundBody: string;
    downloadCv: string; // hero button: this language's PDF
    cvBody: string;
    viewCv: string;
    allAreas: string; // project filter
    area: string; // project page fact label
    research: string; // short nav/heading label
  };
}
