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
  brandColor?: string;
  brandColorEnd?: string;
  categories?: { title: string; links: string[] }[];
  references?: string[];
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
  { id: 'isi', type: 'legal_isi', content: 'Important Safety Information: [Brand] is a prescription medicine used to treat [indication]. Do not use [Brand] if you are allergic to [active ingredient] or any of the ingredients in [Brand].\n\nWARNINGS AND PRECAUTIONS\n[Brand] may increase the risk of infections. In clinical trials, a higher rate of infections was observed in [Brand]-treated subjects compared to placebo-treated subjects. Upper respiratory tract infections, urinary tract infections, and bronchitis were reported more frequently. Monitor patients for signs and symptoms of infection during and after treatment.\n\nBefore using [Brand], tell your healthcare provider about all of your medical conditions, including if you have an active infection, have a history of recurring infections, have diabetes, have a chronic lung disease, have had a recent or scheduled vaccination, are pregnant or plan to become pregnant, or are breastfeeding.\n\nMOST COMMON ADVERSE REACTIONS\nThe most common adverse reactions (incidence ≥5%) include nasopharyngitis, upper respiratory tract infection, injection site reactions, headache, nausea, and diarrhea.\n\nPlease see full Prescribing Information, including Medication Guide.' },
  { id: 'footer', type: 'footer', locked: true },
];

export function getSectionsForLayout(layoutId: string): Section[] {
  switch (layoutId) {
    case 'standard_marketing':
      return [...defaultSections];

    case 'sidebar_nav':
      return [
        { id: 'header', type: 'header', locked: true },
        { id: 'sidebar_hero', type: 'text_block', headline: 'HCP Resource Center', content: 'Welcome to the healthcare professional portal. Access dosing guidelines, clinical evidence, patient support resources, and safety information.' },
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
        { id: 'tc_img_text_1', type: 'image_text', headline: 'Proven efficacy in clinical trials', content: 'In pivotal Phase III studies, patients achieved significant improvement at Week 16, with sustained results through Week 52.', imagePosition: 'left' },
        { id: 'tc_img_text_2', type: 'image_text', headline: 'A well-characterized safety profile', content: 'With over 5 years of real-world data, the safety profile is well understood across multiple indications.', imagePosition: 'right' },
        { id: 'tc_cta', type: 'cta_banner', headline: 'Ready to prescribe?', ctaText: 'Access Prescribing Info' },
        { id: 'tc_isi', type: 'legal_isi', content: 'Important Safety Information: This is a prescription medicine. Do not use if you are allergic to the active ingredient or any of its components. Tell your healthcare provider about all medical conditions before starting treatment.' },
        { id: 'footer', type: 'footer', locked: true },
      ];

    case 'minimal_landing':
      return [
        { id: 'header', type: 'header', locked: true },
        { id: 'ml_hero', type: 'hero', headline: 'One message. Maximum impact.', subheadline: 'A focused landing page designed for campaign-specific messaging and a single call to action.', ctaText: 'Learn More' },
        { id: 'ml_text', type: 'text_block', headline: 'Why this matters', content: 'For patients living with chronic conditions, access to clear and trustworthy information can make all the difference.' },
        { id: 'ml_cta', type: 'cta_banner', headline: 'Take the next step', ctaText: 'Get Started' },
        { id: 'footer', type: 'footer', locked: true },
      ];

    default:
      return [...defaultSections];
  }
}

export interface RecentProjectTemplate {
  name: string;
  type: string;
  date: string;
  brand: string;
  pageType: string;
  layout: string;
  sections: Section[];
}

export const recentProjectTemplates: RecentProjectTemplate[] = [
  {
    name: 'Entresto HCP Portal Refresh',
    type: 'HCP Resource Page',
    date: 'Mar 18, 2026',
    brand: 'Entresto',
    pageType: 'HCP Resource Page',
    layout: 'sidebar_nav',
    sections: [
      { id: 'header', type: 'header', locked: true },
      { id: 'e_welcome', type: 'text_block', headline: 'Entresto HCP Resource Center', content: 'Welcome to the Entresto healthcare professional portal. Find dosing guidelines, clinical evidence, patient support resources, and safety information — all in one place.' },
      { id: 'e_dosing', type: 'text_block', headline: 'Dosing & Administration', content: 'The recommended starting dose of Entresto is 49/51 mg twice daily. After 2–4 weeks, double the dose to the target maintenance dose of 97/103 mg twice daily, as tolerated by the patient. Reduce the starting dose for patients not currently taking an ACE inhibitor or ARB.' },
      { id: 'e_features', type: 'feature_grid', items: [
        { icon: null, title: 'PARADIGM-HF Trial Results', body: 'Entresto reduced the risk of cardiovascular death or heart failure hospitalization by 20% vs. enalapril in the landmark PARADIGM-HF trial.' },
        { icon: null, title: 'Safety & Tolerability', body: 'The most common adverse reactions (≥5%) include hypotension, hyperkalemia, cough, dizziness, and renal impairment.' },
        { icon: null, title: 'Patient Savings Program', body: 'Eligible commercially insured patients may pay as little as $10 per month with the Entresto Savings Card.' },
      ]},
      { id: 'e_img1', type: 'image_text', headline: 'Mechanism of Action', content: 'Entresto contains sacubitril, a neprilysin inhibitor, and valsartan, an ARB. By simultaneously inhibiting neprilysin and blocking the AT1 receptor, Entresto enhances the protective neurohormonal systems of the heart while suppressing the harmful RAAS pathway.', imagePosition: 'left' },
      { id: 'e_cta', type: 'cta_banner', headline: 'Need to discuss a patient case?', ctaText: 'Request a Rep Visit' },
      { id: 'e_isi', type: 'legal_isi', content: 'Important Safety Information: Entresto (sacubitril/valsartan) can cause harm or death to an unborn baby. Do not use Entresto with an ACE inhibitor. If a patient has had angioedema with an ACE inhibitor, do not use Entresto. Do not use Entresto within 36 hours of switching from or to an ACE inhibitor.\n\nEntresto can cause serious side effects including angioedema, hypotension, impaired renal function, and hyperkalemia. Monitor serum potassium and renal function periodically.' },
      { id: 'footer', type: 'footer', locked: true },
    ],
  },
  {
    name: 'Kesimpta Patient Landing Page',
    type: 'Campaign Landing Page',
    date: 'Mar 5, 2026',
    brand: 'Kesimpta',
    pageType: 'Campaign Landing Page',
    layout: 'minimal_landing',
    sections: [
      { id: 'header', type: 'header', locked: true },
      { id: 'k_hero', type: 'hero', headline: 'Take control of your relapsing MS — on your terms.', subheadline: 'Kesimpta is the first and only self-administered, targeted B-cell therapy for relapsing forms of multiple sclerosis. Delivered once monthly with the Sensoready® pen — at home, on your schedule.', ctaText: 'Is Kesimpta Right for Me?' },
      { id: 'k_features', type: 'feature_grid', items: [
        { icon: null, title: 'Proven Efficacy', body: 'In the ASCLEPIOS I and II trials, Kesimpta reduced annualized relapse rates by more than 50% vs. teriflunomide and significantly reduced MRI lesion activity.' },
        { icon: null, title: 'Convenient Self-Injection', body: 'The Sensoready® autoinjector pen is pre-filled and ready to use. No clinic visits or infusions required after the initial loading doses.' },
        { icon: null, title: 'Dedicated Support', body: 'Kesimpta Connect™ provides one-on-one nurse support, financial assistance, and injection training to help you every step of the way.' },
      ]},
      { id: 'k_text', type: 'text_block', headline: 'What is Kesimpta?', content: 'Kesimpta (ofatumumab) is a prescription medicine used to treat relapsing forms of multiple sclerosis (MS) in adults, including clinically isolated syndrome, relapsing-remitting disease, and active secondary progressive disease. It works by targeting and reducing B cells, a type of immune cell thought to play a role in MS.' },
      { id: 'k_img1', type: 'image_text', headline: 'How Kesimpta Works', content: 'Kesimpta precisely targets CD20-positive B cells, which are believed to contribute to myelin damage in MS. By selectively depleting these cells, Kesimpta helps reduce inflammatory activity and relapse frequency.', imagePosition: 'right' },
      { id: 'k_cta', type: 'cta_banner', headline: 'Ready to talk to your doctor about Kesimpta?', ctaText: 'Download Discussion Guide' },
      { id: 'k_isi', type: 'legal_isi', content: 'Important Safety Information: Kesimpta may cause serious side effects including infections. Kesimpta can increase risk of serious infections including progressive multifocal leukoencephalopathy (PML). Tell your healthcare provider if you have an infection or any symptoms of infection.\n\nBefore starting Kesimpta, your healthcare provider should check your blood immunoglobulin levels and may give you vaccines. Do not receive live or live-attenuated vaccines during treatment with Kesimpta.\n\nKesimpta may cause injection-related reactions. The most common side effects include injection site reactions, upper respiratory tract infection, headache, and injection-related reactions.' },
      { id: 'footer', type: 'footer', locked: true },
    ],
  },
  {
    name: 'Pluvicto Conference Microsite',
    type: 'Marketing Homepage',
    date: 'Feb 22, 2026',
    brand: 'Pluvicto',
    pageType: 'Marketing Homepage',
    layout: 'two_column',
    sections: [
      { id: 'header', type: 'header', locked: true },
      { id: 'p_hero', type: 'hero', headline: 'A targeted approach to metastatic castration-resistant prostate cancer.', subheadline: 'Pluvicto is a first-in-class radioligand therapy that delivers beta-minus radiation directly to PSMA-expressing cancer cells. Learn about the clinical evidence presented at ASCO GU 2026.', ctaText: 'View Clinical Data' },
      { id: 'p_img1', type: 'image_text', headline: 'VISION Trial: Overall Survival Benefit', content: 'In the Phase III VISION trial, Pluvicto plus standard of care demonstrated a statistically significant improvement in overall survival vs. standard of care alone in patients with PSMA-positive mCRPC (median OS 15.3 vs. 11.3 months; HR=0.62).', imagePosition: 'left' },
      { id: 'p_img2', type: 'image_text', headline: 'PSMAfore: Earlier Line Data', content: 'The Phase III PSMAfore trial evaluated Pluvicto in taxane-naïve mCRPC patients who progressed on a prior androgen receptor pathway inhibitor. Results showed a significant improvement in radiographic progression-free survival (rPFS) with Pluvicto vs. a change in ARPI.', imagePosition: 'right' },
      { id: 'p_features', type: 'feature_grid', items: [
        { icon: null, title: 'Targeted Radiation', body: 'Pluvicto binds to PSMA on cancer cells and delivers beta-minus radiation directly, potentially sparing surrounding healthy tissue.' },
        { icon: null, title: 'Established Administration', body: 'Administered as an IV infusion every 6 weeks for up to 6 cycles at certified treatment centers with nuclear medicine capabilities.' },
        { icon: null, title: 'ASCO GU 2026 Highlights', body: 'Visit our booth for the latest real-world evidence, subgroup analyses, and updates on the ongoing Phase III trials in earlier treatment settings.' },
      ]},
      { id: 'p_img3', type: 'image_text', headline: 'Patient Identification with PSMA PET Imaging', content: 'PSMA PET/CT imaging is used to identify patients whose tumors express PSMA. A positive PSMA PET scan is required before initiating Pluvicto to confirm appropriate patient selection.', imagePosition: 'left' },
      { id: 'p_cta', type: 'cta_banner', headline: 'Interested in bringing Pluvicto to your center?', ctaText: 'Contact Medical Affairs' },
      { id: 'p_isi', type: 'legal_isi', content: 'Important Safety Information: Pluvicto (lutetium Lu 177 vipivotide tetraxetan) is a radioligand therapeutic agent indicated for the treatment of adult patients with PSMA-positive metastatic castration-resistant prostate cancer (mCRPC) who have been treated with androgen receptor pathway inhibition and taxane-based chemotherapy.\n\nWarnings and Precautions: Myelosuppression — Severe or life-threatening myelosuppression including anemia, thrombocytopenia, lymphopenia, and neutropenia has been reported. Monitor complete blood counts prior to and during treatment. Renal toxicity — Monitor renal function. Dry mouth, nausea, and fatigue are among the most common adverse reactions.' },
      { id: 'footer', type: 'footer', locked: true },
    ],
  },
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
