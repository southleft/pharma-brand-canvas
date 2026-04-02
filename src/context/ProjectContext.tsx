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
      { id: 'e_hero', type: 'hero', headline: 'Heart failure doesn\'t wait.\nNeither should treatment.', subheadline: 'Entresto is the #1 prescribed brand-name heart failure medication in the US. Explore clinical data, dosing, and patient support resources.', ctaText: 'See Prescribing Information', brandColor: '#1a3a6b', brandColorEnd: '#2d5aa0' },
      { id: 'e_stats', type: 'stat_callout', headline: 'PARADIGM-HF: Landmark Results', items: [
        { icon: null, title: '20%', body: 'relative risk reduction in CV death or HF hospitalization vs. enalapril' },
        { icon: null, title: '8,442', body: 'patients enrolled in the pivotal PARADIGM-HF trial' },
        { icon: null, title: '27 mo', body: 'median follow-up duration' },
      ]},
      { id: 'e_dosing', type: 'text_block', headline: 'Dosing & Administration', content: 'The recommended starting dose of Entresto is 49/51 mg twice daily. After 2–4 weeks, double the dose to the target maintenance dose of 97/103 mg twice daily, as tolerated by the patient. Reduce the starting dose for patients not currently taking an ACE inhibitor or an ARB, and for patients with severe renal impairment. Entresto can be administered with or without food.' },
      { id: 'e_img1', type: 'image_text', headline: 'Dual Mechanism of Action', content: 'Entresto combines sacubitril, a neprilysin inhibitor, with valsartan, an angiotensin II receptor blocker. This dual mechanism enhances the protective neurohormonal systems of the heart (natriuretic peptide system) while simultaneously suppressing the harmful effects of the overactive renin-angiotensin-aldosterone system (RAAS).', imagePosition: 'left', ctaText: 'View MOA Animation', brandColor: '#2d5aa0' },
      { id: 'e_features', type: 'feature_grid', headline: 'Resources for Your Practice', subheadline: 'Tools and programs to support your patients with heart failure.', items: [
        { icon: null, title: 'Clinical Reprints', body: 'Download published data from PARADIGM-HF, PARAGON-HF, and PIONEER-HF for your reference library.' },
        { icon: null, title: 'Patient Savings Card', body: 'Eligible commercially insured patients may pay as little as $10/month. Help patients enroll at the point of care.' },
        { icon: null, title: 'Dose Titration Guide', body: 'Step-by-step titration protocols and monitoring recommendations for initiating and optimizing Entresto therapy.' },
        { icon: null, title: 'Nurse Educator Program', body: 'Request a nurse educator visit to help train your staff on patient counseling and injection support.' },
      ]},
      { id: 'e_img2', type: 'image_text', headline: 'Real-World Evidence', content: 'Post-marketing studies and real-world analyses have consistently demonstrated the effectiveness of Entresto across diverse patient populations, including elderly patients, patients with diabetes, and those with varying degrees of renal impairment. Registry data from over 50,000 patients support the trial findings.', imagePosition: 'right', brandColor: '#2d5aa0' },
      { id: 'e_cta', type: 'cta_banner', headline: 'Need to discuss a complex patient case?', subheadline: 'Connect with a Novartis medical science liaison in your area.', ctaText: 'Request a Rep Visit', brandColor: '#1a3a6b' },
      { id: 'e_refs', type: 'references', references: [
        'McMurray JJV, et al. Angiotensin-neprilysin inhibition versus enalapril in heart failure. N Engl J Med. 2014;371(11):993-1004.',
        'Velazquez EJ, et al. Angiotensin-neprilysin inhibition in acute decompensated heart failure. N Engl J Med. 2019;380(6):539-548.',
        'Solomon SD, et al. Angiotensin-neprilysin inhibition in heart failure with preserved ejection fraction. N Engl J Med. 2019;381(17):1609-1620.',
      ]},
      { id: 'e_isi', type: 'legal_isi', content: 'IMPORTANT SAFETY INFORMATION\n\nWARNING: FETAL TOXICITY\nWhen pregnancy is detected, discontinue Entresto as soon as possible. Drugs that act directly on the renin-angiotensin system can cause injury and death to the developing fetus.\n\nCONTRAINDICATIONS\nDo not use with an ACE inhibitor. Do not administer within 36 hours of switching from or to an ACE inhibitor. Do not use in patients with a history of angioedema related to previous ACE inhibitor or ARB therapy. Do not use with aliskiren in patients with diabetes. Do not use in patients with known hypersensitivity to any component.\n\nWARNINGS AND PRECAUTIONS\nAngioedema: Angioedema has been reported with Entresto. If angioedema occurs, discontinue Entresto immediately, provide appropriate therapy, and monitor for airway compromise. Do not readminister. Patients with a prior history of angioedema may be at increased risk.\n\nHypotension: Entresto lowers blood pressure and may cause symptomatic hypotension. Patients with an activated renin-angiotensin system, volume- or salt-depleted patients, and elderly patients are at greater risk. Correct volume or salt depletion prior to administration or start at a lower dose. If hypotension occurs, consider dose adjustment.\n\nImpaired Renal Function: Monitor renal function periodically. Changes in renal function including acute renal failure can be caused by drugs that inhibit the renin-angiotensin system. Patients whose renal function may depend in part on the activity of the RAAS may be at particular risk of developing acute renal failure.\n\nHyperkalemia: Monitor serum potassium periodically. Drugs that inhibit the renin-angiotensin system can cause hyperkalemia. Risk factors include renal insufficiency, diabetes mellitus, and concomitant use of potassium-sparing diuretics.\n\nADVERSE REACTIONS\nMost common adverse reactions (incidence ≥5%) are hypotension, hyperkalemia, cough, dizziness, and renal failure.\n\nPlease see full Prescribing Information.\n\nEntresto is a registered trademark of Novartis AG.\n© 2026 Novartis Pharmaceuticals Corp.     T-ENT-XXXXXXX     4/26' },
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
      { id: 'k_hero', type: 'hero', headline: 'Take control of your\nrelapsing MS — on your terms.', subheadline: 'Kesimpta is the first and only self-administered, targeted B-cell therapy for relapsing forms of multiple sclerosis. Delivered once monthly with the Sensoready® pen — at home, on your schedule.', ctaText: 'Is Kesimpta Right for Me?', brandColor: '#e8550f', brandColorEnd: '#f5873a' },
      { id: 'k_stats', type: 'stat_callout', headline: 'Clinical Results from ASCLEPIOS I & II', items: [
        { icon: null, title: '>50%', body: 'reduction in annualized relapse rate vs. teriflunomide' },
        { icon: null, title: '97.5%', body: 'reduction in Gd+ T1 lesions at Month 12' },
        { icon: null, title: '34%', body: 'lower risk of 3-month confirmed disability worsening' },
      ]},
      { id: 'k_img1', type: 'image_text', headline: 'The Sensoready® Pen', content: 'Kesimpta is delivered via the Sensoready® autoinjector pen — a pre-filled, single-use device designed for simple self-injection at home. After your initial loading doses, you inject just once a month. No clinic visits. No infusion appointments. No IV lines.', imagePosition: 'left', ctaText: 'Watch Injection Tutorial', brandColor: '#e8550f' },
      { id: 'k_features', type: 'feature_grid', headline: 'Why patients choose Kesimpta', items: [
        { icon: null, title: 'Proven Efficacy', body: 'Superior relapse rate reduction and MRI outcomes vs. an established oral DMT in two large Phase III trials.' },
        { icon: null, title: 'At-Home Convenience', body: 'Monthly self-injection that fits your life — no infusion centers, no travel, no time away from what matters.' },
        { icon: null, title: 'Dedicated Support', body: 'Kesimpta Connect™ provides 1-on-1 nurse guidance, financial assistance, and injection training from Day 1.' },
      ]},
      { id: 'k_img2', type: 'image_text', headline: 'How Kesimpta Works', content: 'Kesimpta (ofatumumab) precisely targets CD20-positive B cells, which are believed to be key drivers of the inflammatory damage in relapsing MS. By selectively binding to and depleting these cells, Kesimpta helps reduce the relapses and new brain lesions associated with MS progression.', imagePosition: 'right', brandColor: '#e8550f' },
      { id: 'k_text', type: 'text_block', headline: 'What is Kesimpta?', content: 'Kesimpta (ofatumumab) is a prescription medicine used to treat relapsing forms of multiple sclerosis (MS) in adults, including clinically isolated syndrome, relapsing-remitting disease, and active secondary progressive disease. It is not known if Kesimpta is safe or effective in children.' },
      { id: 'k_categories', type: 'category_grid', headline: 'Patient Resources', categories: [
        { title: 'Getting Started', links: ['Enrollment form', 'Insurance verification', 'First injection checklist'] },
        { title: 'Financial Support', links: ['Co-pay program', 'Patient assistance', 'Insurance support'] },
        { title: 'Living with MS', links: ['Lifestyle tips', 'Community stories', 'Caregiver resources'] },
      ]},
      { id: 'k_cta', type: 'cta_banner', headline: 'Ready to talk to your doctor about Kesimpta?', subheadline: 'Download a discussion guide to bring to your next appointment.', ctaText: 'Download Discussion Guide', brandColor: '#e8550f' },
      { id: 'k_refs', type: 'references', references: [
        'Hauser SL, et al. Ofatumumab versus teriflunomide in multiple sclerosis. N Engl J Med. 2020;383(6):546-557.',
        'Kesimpta [prescribing information]. East Hanover, NJ: Novartis Pharmaceuticals Corp; 2025.',
      ]},
      { id: 'k_isi', type: 'legal_isi', content: 'IMPORTANT SAFETY INFORMATION\n\nCONTRAINDICATIONS\nKesimpta is contraindicated in patients with active hepatitis B virus infection and in patients with a history of life-threatening hypersensitivity reaction to ofatumumab.\n\nWARNINGS AND PRECAUTIONS\nInfections: Kesimpta may increase the risk of infections, including serious bacterial, fungal, and new or reactivated viral infections. Serious and life-threatening infections have occurred. Delay Kesimpta administration in patients with an active infection until the infection is resolved. Cases of progressive multifocal leukoencephalopathy (PML) have been reported with anti-CD20 antibodies.\n\nHepatitis B Virus (HBV): Reactivation and/or Infection: HBV reactivation, in some cases resulting in fulminant hepatitis, hepatic failure, and death, has occurred in patients treated with anti-CD20 antibodies. Perform HBV screening before initiation of Kesimpta. Do not administer to patients with active HBV confirmed by positive results.\n\nProgressive Multifocal Leukoencephalopathy (PML): PML is an opportunistic viral infection of the brain caused by the JC virus that typically only occurs in patients who are immunocompromised. Symptoms of PML are diverse and progress over days to weeks. At the first sign or symptom suggestive of PML, withhold Kesimpta and perform an appropriate diagnostic evaluation.\n\nVaccinations: Administer all immunizations according to immunization guidelines at least 4 weeks prior to initiation of Kesimpta for live or live-attenuated vaccines, and whenever possible, at least 2 weeks prior to initiation of Kesimpta for inactivated vaccines.\n\nInjection-Related Reactions: Injection-related reactions have been reported, most commonly after the first injection. Symptoms may include fever, headache, myalgia, chills, and fatigue.\n\nReduction in Immunoglobulins: Decreased immunoglobulins have been reported with Kesimpta. Monitor quantitative serum immunoglobulins during treatment. After discontinuation, continue monitoring until levels recover.\n\nFetal Risk: Based on animal data, Kesimpta can cause fetal harm. Women of childbearing potential should use effective contraception during treatment and for 6 months after the last dose.\n\nADVERSE REACTIONS\nMost common adverse reactions (incidence ≥10%): upper respiratory tract infection, headache, injection-related reactions, and local injection site reactions.\n\nPlease see full Prescribing Information, including Medication Guide.\n\nKesimpta is a registered trademark of Novartis AG.\n© 2026 Novartis Pharmaceuticals Corp.     T-KES-XXXXXXX     3/26' },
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
      { id: 'p_hero', type: 'hero', headline: 'Precisely targeted therapy\nfor metastatic prostate cancer.', subheadline: 'Pluvicto is a first-in-class radioligand therapy delivering beta-minus radiation directly to PSMA-expressing cancer cells. Explore the clinical evidence from the VISION and PSMAfore trials.', ctaText: 'View Clinical Data', brandColor: '#4a2170', brandColorEnd: '#7b3db5' },
      { id: 'p_stats', type: 'stat_callout', headline: 'VISION Trial Results', items: [
        { icon: null, title: '15.3 mo', body: 'median overall survival with Pluvicto + SOC' },
        { icon: null, title: 'HR 0.62', body: 'hazard ratio for overall survival vs. SOC alone' },
        { icon: null, title: '831', body: 'patients randomized in the Phase III VISION trial' },
      ]},
      { id: 'p_img1', type: 'image_text', headline: 'VISION Trial: Significant Survival Benefit', content: 'In the Phase III VISION trial, Pluvicto plus standard of care demonstrated a statistically significant improvement in overall survival vs. standard of care alone in patients with PSMA-positive mCRPC who had received prior ARPI and taxane-based chemotherapy (median OS 15.3 vs. 11.3 months; HR=0.62, p<0.001).', imagePosition: 'left', ctaText: 'Read Full Study Results', brandColor: '#4a2170' },
      { id: 'p_img2', type: 'image_text', headline: 'PSMAfore: Moving to Earlier Lines', content: 'The Phase III PSMAfore trial evaluated Pluvicto in taxane-naïve mCRPC patients who progressed on a prior ARPI. Pluvicto demonstrated a statistically significant improvement in radiographic progression-free survival (rPFS) compared to a change in ARPI (HR=0.53), supporting the investigation of Pluvicto in earlier treatment settings.', imagePosition: 'right', brandColor: '#4a2170' },
      { id: 'p_features', type: 'feature_grid', headline: 'Understanding Pluvicto', items: [
        { icon: null, title: 'Targeted Radiation', body: 'Pluvicto binds to PSMA on cancer cells and delivers beta-minus radiation directly to the tumor microenvironment, potentially sparing surrounding healthy tissue.' },
        { icon: null, title: 'Established Protocol', body: 'Administered as an IV infusion every 6 weeks for up to 6 cycles at certified nuclear medicine treatment centers by qualified healthcare professionals.' },
        { icon: null, title: 'Patient Selection', body: 'PSMA PET/CT imaging is required before initiating therapy to confirm PSMA expression and appropriate patient selection for treatment.' },
        { icon: null, title: 'Monitoring', body: 'Regular monitoring of complete blood counts, renal function, and liver function is recommended throughout the treatment course.' },
      ]},
      { id: 'p_img3', type: 'image_text', headline: 'PSMA PET Imaging & Patient Identification', content: 'PSMA PET/CT imaging has transformed patient selection for radioligand therapy. A positive PSMA PET scan is required to confirm tumor PSMA expression before initiating Pluvicto. This precision medicine approach ensures treatment is directed to patients most likely to benefit.', imagePosition: 'left', ctaText: 'Learn About PSMA PET', brandColor: '#4a2170' },
      { id: 'p_categories', type: 'category_grid', headline: 'Conference Resources', categories: [
        { title: 'Clinical Data', links: ['VISION full results', 'PSMAfore interim analysis', 'Subgroup analyses', 'Real-world evidence'] },
        { title: 'Treatment Center Info', links: ['Find a certified center', 'Certification requirements', 'Referral process'] },
        { title: 'Medical Information', links: ['Full prescribing information', 'Request medical information', 'Ongoing clinical trials'] },
      ]},
      { id: 'p_cta', type: 'cta_banner', headline: 'Interested in bringing Pluvicto to your treatment center?', subheadline: 'Learn about certification requirements and the referral process.', ctaText: 'Contact Medical Affairs', brandColor: '#4a2170' },
      { id: 'p_refs', type: 'references', references: [
        'Sartor O, et al. Lutetium-177-PSMA-617 for metastatic castration-resistant prostate cancer. N Engl J Med. 2021;385(12):1091-1103.',
        'Fizazi K, et al. [177Lu]Lu-PSMA-617 versus a change of androgen receptor pathway inhibitor therapy for taxane-naïve patients with progressive metastatic castration-resistant prostate cancer: primary results of PSMAfore. Lancet. 2024;S0140-6736(24)00651-2.',
        'PLUVICTO [prescribing information]. East Hanover, NJ: Novartis Pharmaceuticals Corp; 2025.',
      ]},
      { id: 'p_isi', type: 'legal_isi', content: 'IMPORTANT SAFETY INFORMATION\n\nINDICATION\nPluvicto (lutetium Lu 177 vipivotide tetraxetan) is indicated for the treatment of adult patients with prostate-specific membrane antigen (PSMA)-positive metastatic castration-resistant prostate cancer (mCRPC) who have been treated with androgen receptor (AR) pathway inhibition and taxane-based chemotherapy.\n\nWARNINGS AND PRECAUTIONS\nMyelosuppression: Severe and life-threatening myelosuppression, including anemia, thrombocytopenia, lymphopenia, leukopenia, and neutropenia, occurred in patients treated with Pluvicto. Monitor complete blood counts prior to initiation and before each dose. Withhold, reduce dose, or permanently discontinue based on severity.\n\nRenal Toxicity: Severe renal toxicity occurred in patients treated with Pluvicto. Monitor estimated glomerular filtration rate (eGFR) at baseline and periodically during treatment. Withhold, reduce dose, or permanently discontinue based on severity.\n\nDry Mouth and Dry Eye: Pluvicto causes radiation-mediated damage to salivary and lacrimal glands. Monitor patients and manage symptoms.\n\nRadiation Exposure: Pluvicto contributes to a patient\'s overall long-term cumulative radiation exposure. Ensure safe handling practices. Advise patients to limit close contact with household members, especially children and pregnant women, for 7 days after each dose.\n\nSecondary Malignancies: Second primary malignancies, including myelodysplastic syndrome and acute myeloid leukemia, have been reported. The benefit of Pluvicto should be weighed against the risk of secondary malignancies.\n\nEmbryofetal Toxicity: Pluvicto can cause fetal harm. Advise male patients with female partners of reproductive potential to use effective contraception during treatment and for 14 weeks after the last dose.\n\nInfertility: Pluvicto may cause infertility in males.\n\nADVERSE REACTIONS\nMost common adverse reactions (≥20%) were fatigue, dry mouth, nausea, anemia, decreased appetite, and constipation. Most common laboratory abnormalities (≥30%) were decreased lymphocytes, decreased hemoglobin, decreased leukocytes, decreased platelets, decreased calcium, and decreased sodium.\n\nPlease see full Prescribing Information.\n\nPluvicto is a registered trademark of Novartis AG.\n© 2026 Advanced Accelerator Applications, a Novartis company.     T-PLU-XXXXXXX     2/26' },
      { id: 'footer', type: 'footer', locked: true },
    ],
  },
];
interface ProjectContextType {
  project: ProjectData;
  setProject: React.Dispatch<React.SetStateAction<ProjectData>>;
  sections: Section[];
  setSections: React.Dispatch<React.SetStateAction<Section[]>>;
  reviewOpen: boolean;
  setReviewOpen: React.Dispatch<React.SetStateAction<boolean>>;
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
  const [reviewOpen, setReviewOpen] = useState(false);

  return (
    <ProjectContext.Provider value={{ project, setProject, sections, setSections, reviewOpen, setReviewOpen }}>
      {children}
    </ProjectContext.Provider>
  );
}

export function useProject() {
  const ctx = useContext(ProjectContext);
  if (!ctx) throw new Error('useProject must be used within ProjectProvider');
  return ctx;
}
