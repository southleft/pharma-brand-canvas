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
  imagePosition?: 'left' | 'right';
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

export function getSectionsForLayout(layoutId: string): Section[] {
  switch (layoutId) {
    case 'standard_marketing':
      return [...defaultSections];

    case 'sidebar_nav':
      return [
        { id: 'header', type: 'header', locked: true },
        { id: 'sidebar_hero', type: 'text_block', headline: 'Welcome', content: 'Use the sidebar to navigate between resource topics. This layout is ideal for HCP portals and multi-page resource hubs.' },
        { id: 'sidebar_content_1', type: 'text_block', headline: 'Dosing & Administration', content: 'Recommended dosing information and administration guidelines for healthcare professionals.' },
        { id: 'sidebar_content_2', type: 'feature_grid', items: [
          { icon: null, title: 'Clinical Data', body: 'Access pivotal trial results and real-world evidence summaries.' },
          { icon: null, title: 'Safety Profile', body: 'Review adverse reactions, contraindications, and warnings.' },
          { icon: null, title: 'Patient Resources', body: 'Downloadable guides and support program enrollment.' },
        ]},
        { id: 'sidebar_cta', type: 'cta_banner', headline: 'Need more information?', ctaText: 'Request a Rep Visit' },
        { id: 'footer', type: 'footer', locked: true },
      ];

    case 'two_column':
      return [
        { id: 'header', type: 'header', locked: true },
        { id: 'tc_hero', type: 'hero', headline: 'A new approach to treatment', subheadline: 'Explore how this therapy is changing outcomes for patients with moderate-to-severe conditions.', ctaText: 'See the Data' },
        { id: 'tc_img_text_1', type: 'image_text', headline: 'Proven efficacy in clinical trials', content: 'In pivotal Phase III studies, patients achieved significant skin clearance at Week 16, with sustained results through Week 52.', imagePosition: 'left' },
        { id: 'tc_img_text_2', type: 'image_text', headline: 'A well-characterized safety profile', content: 'With over 5 years of real-world data, the safety profile is well understood. Common adverse reactions include nasopharyngitis and upper respiratory tract infection.', imagePosition: 'right' },
        { id: 'tc_img_text_3', type: 'image_text', headline: 'Comprehensive patient support', content: 'From copay assistance to injection training, the patient support program helps ensure continuity of care and treatment adherence.', imagePosition: 'left' },
        { id: 'tc_cta', type: 'cta_banner', headline: 'Ready to prescribe?', ctaText: 'Access Prescribing Info' },
        { id: 'tc_isi', type: 'legal_isi', content: 'Important Safety Information: This is a prescription medicine. Do not use if you are allergic to the active ingredient or any of its components. Tell your healthcare provider about all medical conditions before starting treatment.' },
        { id: 'footer', type: 'footer', locked: true },
      ];

    case 'minimal_landing':
      return [
        { id: 'header', type: 'header', locked: true },
        { id: 'ml_hero', type: 'hero', headline: 'One message. Maximum impact.', subheadline: 'A focused landing page designed for campaign-specific messaging and a single call to action.', ctaText: 'Learn More' },
        { id: 'ml_text', type: 'text_block', headline: 'Why this matters', content: 'For patients living with chronic conditions, access to clear and trustworthy information can make all the difference. This page delivers a single, focused narrative to drive awareness and action.' },
        { id: 'ml_cta', type: 'cta_banner', headline: 'Take the next step', ctaText: 'Get Started' },
        { id: 'footer', type: 'footer', locked: true },
      ];

    default:
      return [...defaultSections];
  }
}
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
