import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface ProjectData {
  name: string;
  pageType: string;
  brand: string;
  brief: string;
  layout: string | null;
  sections: Section[];
  aiAssist: boolean;
}

export interface Section {
  id: string;
  type: string;
  headline?: string;
  subheadline?: string;
  ctaText?: string;
  items?: { icon: null; title: string; body: string }[];
  content?: string;
  locked?: boolean;
}

const defaultSections: Section[] = [
  { id: 'header', type: 'header', locked: true },
  { id: 'hero', type: 'hero', headline: 'Headline goes here', subheadline: 'Supporting copy for the hero section. Describe the key message or value proposition.', ctaText: 'Learn More' },
  { id: 'features', type: 'feature_grid', items: [
    { icon: null, title: 'Feature title', body: 'Brief description of this feature or benefit for the user.' },
    { icon: null, title: 'Feature title', body: 'Brief description of this feature or benefit for the user.' },
    { icon: null, title: 'Feature title', body: 'Brief description of this feature or benefit for the user.' },
  ]},
  { id: 'cta', type: 'cta_banner', headline: 'Ready to get started?', ctaText: 'Get Started' },
  { id: 'isi', type: 'legal_isi', content: 'Important Safety Information: Cosentyx is a prescription medicine used to treat moderate-to-severe plaque psoriasis in adults who may benefit from taking injections or pills (systemic therapy) or phototherapy (treatment using ultraviolet or UV light).\n\nDo not use Cosentyx if you are allergic to secukinumab or any of the ingredients in Cosentyx. See the end of the Medication Guide for a complete list of ingredients.\n\nBefore using Cosentyx, tell your healthcare provider about all of your medical conditions, including if you have any of the conditions or symptoms listed above, have Crohn\'s disease, have had a recent vaccination or are scheduled to receive a vaccination, or are pregnant or plan to become pregnant.' },
  { id: 'footer', type: 'footer', locked: true },
];

interface ProjectContextType {
  project: ProjectData;
  setProject: React.Dispatch<React.SetStateAction<ProjectData>>;
  sections: Section[];
  setSections: React.Dispatch<React.SetStateAction<Section[]>>;
}

const ProjectContext = createContext<ProjectContextType | null>(null);

export function ProjectProvider({ children }: { children: ReactNode }) {
  const [project, setProject] = useState<ProjectData>({
    name: '',
    pageType: '',
    brand: '',
    brief: '',
    layout: null,
    sections: [],
    aiAssist: false,
  });
  const [sections, setSections] = useState<Section[]>(defaultSections);

  return (
    <ProjectContext.Provider value={{ project, setProject, sections, setSections }}>
      {children}
    </ProjectContext.Provider>
  );
}

export function useProject() {
  const ctx = useContext(ProjectContext);
  if (!ctx) throw new Error('useProject must be used within ProjectProvider');
  return ctx;
}
