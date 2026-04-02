import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProject, Section } from '@/context/ProjectContext';
import TopNav from '@/components/TopNav';
import {
  Image, Lock, ArrowUp, ArrowDown, Copy, Trash2, Plus,
  LayoutTemplate, Type, Columns, ImageIcon, CreditCard,
  ListOrdered, Minus, AlertTriangle, GripVertical, Bold, Italic, Link, RemoveFormatting, Upload, FolderOpen,
  BarChart3, FileText, ChevronRight, ArrowRight, Check, X as XIcon, Sparkles
} from 'lucide-react';
import { toast } from 'sonner';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable, arrayMove } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const aiSuggestions: Record<string, string> = {
  hero_headline: 'Discover a new standard of care in moderate-to-severe plaque psoriasis.',
  hero_sub: 'Cosentyx provides sustained relief with a proven safety profile trusted by dermatologists worldwide.',
  cta_headline: 'Take the next step in patient care.',
  feature_0: 'Sustained Clearance',
  feature_1: 'Proven Safety Profile',
  feature_2: 'Patient Support Program',
};

const componentOptions = [
  { type: 'hero', icon: LayoutTemplate, label: 'Hero', desc: 'Full-width hero with image and CTA' },
  { type: 'feature_grid', icon: Columns, label: 'Feature Grid', desc: 'Multi-column feature cards' },
  { type: 'cta_banner', icon: CreditCard, label: 'CTA Banner', desc: 'Highlighted call-to-action band' },
  { type: 'text_block', icon: Type, label: 'Text Block', desc: 'Rich text content section' },
  { type: 'image_text', icon: ImageIcon, label: 'Image + Text', desc: 'Side-by-side image and copy' },
  { type: 'stat_callout', icon: BarChart3, label: 'Stat Callout', desc: 'Key data points with emphasis' },
  { type: 'category_grid', icon: ListOrdered, label: 'Category Grid', desc: 'Multi-column link categories' },
  { type: 'references', icon: FileText, label: 'References', desc: 'Footnotes and citations' },
  { type: 'legal_isi', icon: AlertTriangle, label: 'Legal / ISI', desc: 'Required safety information' },
  { type: 'divider', icon: Minus, label: 'Divider', desc: 'Visual separator between sections' },
];

function FloatingToolbar() {
  return (
    <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex items-center bg-card border border-border rounded shadow-sm z-20">
      {[Bold, Italic, Link, RemoveFormatting].map((Icon, i) => (
        <button key={i} className="w-7 h-9 flex items-center justify-center text-muted-foreground hover:text-foreground">
          <Icon size={14} strokeWidth={1.75} />
        </button>
      ))}
    </div>
  );
}

function SectionToolbar({ onMove, onDuplicate, onDelete }: { onMove: (dir: -1|1) => void; onDuplicate: () => void; onDelete: () => void }) {
  return (
    <div className="absolute top-2 right-2 flex items-center gap-0.5 bg-card border border-border rounded shadow-sm opacity-0 group-hover:opacity-100 z-10">
      {[
        { icon: ArrowUp, action: () => onMove(-1) },
        { icon: ArrowDown, action: () => onMove(1) },
        { icon: Copy, action: onDuplicate },
        { icon: Trash2, action: onDelete },
      ].map(({ icon: Icon, action }, i) => (
        <button key={i} className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground" onClick={action}>
          <Icon size={14} strokeWidth={1.75} />
        </button>
      ))}
    </div>
  );
}

function SectionInserter({ onInsert }: { onInsert: (type: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative flex items-center justify-center py-3">
      <div className="w-full border-t border-dashed border-border" />
      <button
        className="absolute w-6 h-6 rounded-full bg-card border border-border-subtle flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground z-10"
        onClick={() => setOpen(!open)}
      >
        <Plus size={14} strokeWidth={1.75} />
      </button>
      {open && (
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[440px] bg-card border border-border rounded shadow-lg z-30 p-3">
          <div className="text-[13px] font-medium text-foreground mb-2">Add section</div>
          <div className="grid grid-cols-2 gap-2">
            {componentOptions.map(opt => (
              <button
                key={opt.type}
                className="flex items-start gap-2 p-2 rounded hover:bg-secondary text-left"
                onClick={() => { onInsert(opt.type); setOpen(false); }}
              >
                <opt.icon size={16} strokeWidth={1.75} className="text-muted-foreground mt-0.5 shrink-0" />
                <div>
                  <div className="text-[13px] font-medium text-foreground">{opt.label}</div>
                  <div className="text-xs text-placeholder">{opt.desc}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function EditableText({ value, className, aiHint, aiOn }: { value: string; className?: string; tag?: string; aiHint?: string; aiOn?: boolean }) {
  const [focused, setFocused] = useState(false);
  const [text, setText] = useState(value);
  const ref = useRef<HTMLDivElement>(null);
  const isPlaceholder = text === value;

  return (
    <div className="relative">
      {focused && <FloatingToolbar />}
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        className={className}
        onFocus={() => setFocused(true)}
        onBlur={e => { setFocused(false); setText(e.currentTarget.textContent || ''); }}
      >
        {text}
      </div>
      {aiOn && aiHint && isPlaceholder && (
        <div
          className="text-placeholder italic text-sm mt-1 cursor-pointer hover:text-muted-foreground"
          onClick={() => { if (ref.current) { ref.current.textContent = aiHint; setText(aiHint); } }}
        >
          {aiHint}
        </div>
      )}
    </div>
  );
}

function ManagedTag() {
  return (
    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-placeholder bg-card border border-border rounded px-2 py-0.5 shadow-sm">
      <Lock size={10} strokeWidth={1.75} />
      Managed globally
    </span>
  );
}

function HeaderSection() {
  return (
    <div className="relative opacity-60 pointer-events-none">
      <div className="bg-secondary/40 border border-dashed border-border p-4 rounded">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-5 bg-border rounded" />
            <span className="text-[13px] text-placeholder">Brand Logo</span>
          </div>
          <div className="flex items-center gap-4">
            {['Home', 'About', 'Resources', 'Contact'].map(l => (
              <span key={l} className="text-[13px] text-placeholder">{l}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute -top-2.5 right-3 z-10">
        <ManagedTag />
      </div>
    </div>
  );
}

function HeroSection({ section, aiOn }: { section: Section; aiOn: boolean }) {
  const [showUpload, setShowUpload] = useState(false);

  // Check if this hero has a brandColor hint
  const bgStyle = section.brandColor
    ? { background: `linear-gradient(135deg, ${section.brandColor} 0%, ${section.brandColorEnd || section.brandColor} 100%)` }
    : undefined;

  return (
    <div className="-mx-10 -mt-1">
      <div
        className="relative w-full min-h-[360px] flex items-center"
        style={bgStyle || { background: 'linear-gradient(135deg, hsl(var(--secondary)) 0%, hsl(var(--muted)) 100%)' }}
        onMouseEnter={() => setShowUpload(true)}
        onMouseLeave={() => setShowUpload(false)}
      >
        {showUpload && (
          <div className="absolute top-4 right-4 flex gap-2 z-10">
            <button className="h-8 px-3 text-[12px] font-medium bg-card/90 border border-border rounded flex items-center gap-1.5 shadow-sm hover:bg-card">
              <Upload size={12} strokeWidth={1.75} /> Upload
            </button>
            <button className="h-8 px-3 text-[12px] font-medium bg-card/90 border border-border rounded flex items-center gap-1.5 shadow-sm hover:bg-card">
              <FolderOpen size={12} strokeWidth={1.75} /> Library
            </button>
          </div>
        )}
        <div className="relative z-[1] px-10 py-12 max-w-[640px]">
          <EditableText
            value={section.headline || ''}
            className={`text-[32px] font-semibold leading-tight ${section.brandColor ? 'text-white' : 'text-foreground'}`}
            aiHint={aiSuggestions.hero_headline}
            aiOn={aiOn}
          />
          <EditableText
            value={section.subheadline || ''}
            className={`text-[15px] mt-4 leading-relaxed ${section.brandColor ? 'text-white/80' : 'text-muted-foreground'}`}
            aiHint={aiSuggestions.hero_sub}
            aiOn={aiOn}
          />
          {section.ctaText && (
            <div className="mt-6">
              <span
                contentEditable
                suppressContentEditableWarning
                className="inline-flex items-center gap-2 h-10 px-5 text-sm font-medium text-primary-foreground bg-primary rounded leading-10 shadow-sm"
              >
                {section.ctaText}
              </span>
            </div>
          )}
        </div>
        {/* Decorative image placeholder area */}
        <div className="absolute right-0 top-0 bottom-0 w-[45%] flex items-center justify-center opacity-20">
          <Image size={64} strokeWidth={1} className={section.brandColor ? 'text-white' : 'text-muted-foreground'} />
        </div>
      </div>
    </div>
  );
}

function FeatureGridSection({ section, aiOn }: { section: Section; aiOn: boolean }) {
  const cols = (section.items || []).length;
  const gridCols = cols <= 2 ? 'grid-cols-2' : cols === 4 ? 'grid-cols-4' : 'grid-cols-3';
  return (
    <div>
      {section.headline && (
        <EditableText value={section.headline} className="text-lg font-semibold text-foreground mb-1" />
      )}
      {section.subheadline && (
        <EditableText value={section.subheadline} className="text-sm text-muted-foreground mb-4" />
      )}
      {!section.headline && <span className="section-label">Features</span>}
      <div className={`grid ${gridCols} gap-6 mt-3`}>
        {(section.items || []).map((item, i) => (
          <div key={i} className="border border-border rounded p-5 bg-card hover:shadow-sm transition-shadow">
            <div className="w-10 h-10 rounded bg-primary/8 flex items-center justify-center mb-3">
              <LayoutTemplate size={18} strokeWidth={1.75} className="text-primary" />
            </div>
            <EditableText value={item.title} className="text-[14px] font-semibold text-foreground" aiHint={aiSuggestions[`feature_${i}`]} aiOn={aiOn} />
            <EditableText value={item.body} className="text-[13px] text-muted-foreground mt-1.5 leading-relaxed" />
          </div>
        ))}
      </div>
    </div>
  );
}

function CtaBannerSection({ section, aiOn }: { section: Section; aiOn: boolean }) {
  const bgStyle = section.brandColor
    ? { background: section.brandColor }
    : undefined;

  return (
    <div
      className="-mx-10 px-10 py-12 text-center"
      style={bgStyle || { background: 'hsl(var(--secondary))' }}
    >
      <EditableText
        value={section.headline || ''}
        className={`text-xl font-semibold ${section.brandColor ? 'text-white' : 'text-foreground'}`}
        aiHint={aiSuggestions.cta_headline}
        aiOn={aiOn}
      />
      {section.subheadline && (
        <EditableText
          value={section.subheadline}
          className={`text-sm mt-2 ${section.brandColor ? 'text-white/70' : 'text-muted-foreground'}`}
        />
      )}
      <div className="mt-5">
        <span
          contentEditable
          suppressContentEditableWarning
          className={`inline-flex items-center gap-2 h-10 px-5 text-sm font-medium rounded leading-10 shadow-sm ${
            section.brandColor
              ? 'text-foreground bg-white'
              : 'text-primary-foreground bg-primary'
          }`}
        >
          {section.ctaText}
        </span>
      </div>
    </div>
  );
}

function LegalIsiSection({ section }: { section: Section }) {
  return (
    <div className="border border-border rounded bg-secondary/30 p-6">
      <div className="flex items-center gap-2 mb-3">
        <AlertTriangle size={14} strokeWidth={2} className="text-warning" />
        <span className="text-xs font-semibold uppercase tracking-wider text-warning">Important Safety Information</span>
      </div>
      <div className="border-t border-border pt-4">
        <div
          contentEditable
          suppressContentEditableWarning
          className="text-[12px] leading-[1.7] text-muted-foreground whitespace-pre-line columns-1 md:columns-2 gap-8"
          onInput={() => toast('Edits to required safety content will be flagged for compliance review.', { duration: 3000 })}
        >
          {section.content}
        </div>
      </div>
    </div>
  );
}

function FooterSection() {
  return (
    <div className="relative opacity-60 pointer-events-none">
      <div className="bg-secondary/40 border border-dashed border-border p-6 rounded">
        <div className="flex items-center justify-between text-[13px] text-placeholder">
          <div className="flex items-center gap-3">
            <div className="w-20 h-6 bg-border rounded" />
            <span>© 2026 Novartis Pharmaceuticals Corp.</span>
          </div>
          <div className="flex gap-4">
            {['Privacy Policy', 'Terms of Use', 'Accessibility', 'Contact Us'].map(l => (
              <span key={l} className="hover:underline">{l}</span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4 mt-3 text-[11px] text-placeholder/70">
          <span>Novartis Pharmaceuticals Corporation</span>
          <span>·</span>
          <span>East Hanover, New Jersey 07936-1080</span>
          <span>·</span>
          <span>Job code: XX-XXXXXXX</span>
          <span>·</span>
          <span>4/26</span>
        </div>
      </div>
      <div className="absolute -top-2.5 right-3 z-10">
        <ManagedTag />
      </div>
    </div>
  );
}

function TextBlockSection({ section }: { section: Section }) {
  return (
    <div>
      {section.headline && (
        <EditableText value={section.headline} className="text-lg font-semibold text-foreground mb-2" />
      )}
      <EditableText value={section.content || 'Add your content here.'} className="text-[13px] text-foreground leading-relaxed" />
    </div>
  );
}

function ImageTextSection({ section }: { section: Section }) {
  const [showUpload, setShowUpload] = useState(false);
  const imgLeft = section.imagePosition !== 'right';

  const accentColor = section.brandColor || 'hsl(var(--secondary))';

  const imageBlock = (
    <div
      className="w-full h-[260px] rounded-sm flex items-center justify-center relative cursor-pointer overflow-hidden"
      style={{ background: `linear-gradient(160deg, ${accentColor}22, ${accentColor}11)` }}
      onMouseEnter={() => setShowUpload(true)}
      onMouseLeave={() => setShowUpload(false)}
    >
      {showUpload ? (
        <div className="absolute inset-0 bg-card/90 flex flex-col items-center justify-center gap-2">
          <button className="h-8 px-3 text-[12px] font-medium text-foreground border border-border-subtle rounded bg-transparent hover:bg-secondary flex items-center gap-2">
            <Upload size={12} strokeWidth={1.75} /> Upload image
          </button>
          <button className="h-8 px-3 text-[12px] font-medium text-foreground border border-border-subtle rounded bg-transparent hover:bg-secondary flex items-center gap-2">
            <FolderOpen size={12} strokeWidth={1.75} /> From library
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2">
          <Image size={32} strokeWidth={1} className="text-muted-foreground/40" />
          <span className="text-[11px] text-placeholder">Image placeholder</span>
        </div>
      )}
    </div>
  );
  const textBlock = (
    <div className="flex flex-col justify-center py-4">
      <EditableText value={section.headline || 'Section headline'} className="text-[18px] font-semibold text-foreground leading-snug" />
      <EditableText value={section.content || 'Describe this feature or section.'} className="text-[13px] text-muted-foreground mt-3 leading-relaxed" />
      {section.ctaText && (
        <div className="mt-4">
          <span className="text-[13px] font-medium text-primary inline-flex items-center gap-1 cursor-pointer hover:underline">
            {section.ctaText} <ChevronRight size={14} />
          </span>
        </div>
      )}
    </div>
  );
  return (
    <div className="grid grid-cols-2 gap-10 items-center">
      {imgLeft ? <>{imageBlock}{textBlock}</> : <>{textBlock}{imageBlock}</>}
    </div>
  );
}

function StatCalloutSection({ section }: { section: Section }) {
  const stats = section.items || [
    { icon: null, title: '80%', body: 'of patients achieved clear skin' },
    { icon: null, title: '52 wks', body: 'sustained response duration' },
    { icon: null, title: '5+ yrs', body: 'of real-world safety data' },
  ];
  return (
    <div className="-mx-10 px-10 py-10" style={{ background: 'hsl(var(--secondary))' }}>
      {section.headline && (
        <EditableText value={section.headline} className="text-lg font-semibold text-foreground text-center mb-6" />
      )}
      <div className={`grid grid-cols-${stats.length > 4 ? 4 : stats.length} gap-8`}>
        {stats.map((stat, i) => (
          <div key={i} className="text-center">
            <div className="text-[28px] font-semibold text-primary">{stat.title}</div>
            <div className="text-[13px] text-muted-foreground mt-1">{stat.body}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CategoryGridSection({ section }: { section: Section }) {
  const categories = section.categories || [
    { title: 'Category 1', links: ['Link one', 'Link two', 'Link three'] },
    { title: 'Category 2', links: ['Link one', 'Link two', 'Link three'] },
    { title: 'Category 3', links: ['Link one', 'Link two', 'Link three'] },
  ];
  return (
    <div>
      {section.headline && (
        <EditableText value={section.headline} className="text-lg font-semibold text-foreground mb-4" />
      )}
      <div className="grid grid-cols-3 gap-8">
        {categories.map((cat: any, i: number) => (
          <div key={i}>
            <div className="text-[13px] font-semibold text-foreground uppercase tracking-wide mb-3">{cat.title}</div>
            <div className="space-y-2">
              {cat.links.map((link: string, j: number) => (
                <div key={j} className="flex items-center gap-2 text-[13px] text-primary cursor-pointer hover:underline">
                  <ChevronRight size={12} /> {link}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReferencesSection({ section }: { section: Section }) {
  const refs = section.references || ['Reference 1.', 'Reference 2.'];
  return (
    <div className="border-t border-border pt-4">
      <span className="text-[11px] font-semibold uppercase tracking-wider text-placeholder">References</span>
      <ol className="mt-2 space-y-1 list-decimal list-inside">
        {refs.map((ref: string, i: number) => (
          <li key={i} className="text-[11px] text-muted-foreground leading-relaxed">{ref}</li>
        ))}
      </ol>
    </div>
  );
}

function DividerSection() {
  return <div className="border-t border-border my-2" />;
}

function SidebarNav() {
  const navItems = ['Overview', 'Dosing', 'Clinical Data', 'Safety', 'Resources'];
  return (
    <nav className="space-y-0.5">
      {navItems.map((item, i) => (
        <div
          key={item}
          className={`text-[13px] px-3 py-2 rounded cursor-pointer ${
            i === 0 ? 'bg-primary/5 text-primary font-medium' : 'text-muted-foreground hover:bg-secondary'
          }`}
        >
          {item}
        </div>
      ))}
    </nav>
  );
}

function renderSection(section: Section, aiOn: boolean) {
  switch (section.type) {
    case 'header': return <HeaderSection />;
    case 'hero': return <HeroSection section={section} aiOn={aiOn} />;
    case 'feature_grid': return <FeatureGridSection section={section} aiOn={aiOn} />;
    case 'cta_banner': return <CtaBannerSection section={section} aiOn={aiOn} />;
    case 'legal_isi': return <LegalIsiSection section={section} />;
    case 'footer': return <FooterSection />;
    case 'text_block': return <TextBlockSection section={section} />;
    case 'image_text': return <ImageTextSection section={section} />;
    case 'stat_callout': return <StatCalloutSection section={section} />;
    case 'category_grid': return <CategoryGridSection section={section} />;
    case 'references': return <ReferencesSection section={section} />;
    case 'divider': return <DividerSection />;
    default: return <TextBlockSection section={section} />;
  }
}

function createSection(type: string): Section {
  const id = `${type}_${Date.now()}`;
  switch (type) {
    case 'hero': return { id, type, headline: 'Headline goes here', subheadline: 'Supporting copy for the hero section.', ctaText: 'Learn More' };
    case 'feature_grid': return { id, type, items: [
      { icon: null, title: 'Feature title', body: 'Brief description of this feature.' },
      { icon: null, title: 'Feature title', body: 'Brief description of this feature.' },
      { icon: null, title: 'Feature title', body: 'Brief description of this feature.' },
    ]};
    case 'cta_banner': return { id, type, headline: 'Ready to get started?', ctaText: 'Get Started' };
    case 'legal_isi': return { id, type, content: 'Important Safety Information: [Brand name] is a prescription medicine...' };
    case 'text_block': return { id, type, headline: 'Section heading', content: 'Add your content here.' };
    case 'image_text': return { id, type, headline: 'Feature headline', content: 'Describe this feature or section.', imagePosition: 'left' as const };
    case 'stat_callout': return { id, type, headline: 'Key Results', items: [
      { icon: null, title: '80%', body: 'of patients achieved primary endpoint' },
      { icon: null, title: '52 wks', body: 'sustained response' },
      { icon: null, title: '5+ yrs', body: 'safety data' },
    ]};
    case 'category_grid': return { id, type, headline: 'Explore Resources', categories: [
      { title: 'Category 1', links: ['Link one', 'Link two'] },
      { title: 'Category 2', links: ['Link one', 'Link two'] },
      { title: 'Category 3', links: ['Link one', 'Link two'] },
    ]};
    case 'references': return { id, type, references: ['Author et al. Journal Name. Year;Vol(Issue):Pages.'] };
    case 'divider': return { id, type };
    default: return { id, type };
  }
}

function SortableSection({ section, index, total, aiOn, onMove, onDuplicate, onDelete, onInsert }: {
  section: Section; index: number; total: number; aiOn: boolean;
  onMove: (dir: -1 | 1) => void; onDuplicate: () => void; onDelete: () => void; onInsert: (type: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: section.id,
    disabled: !!section.locked,
  });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 50 : undefined,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <div className={`relative group ${section.locked ? '' : 'hover:outline hover:outline-1 hover:outline-dashed hover:outline-primary'} rounded p-1`}>
        {!section.locked && (
          <>
            <div
              className="absolute left-0 top-1/2 -translate-x-3 -translate-y-1/2 opacity-0 group-hover:opacity-100 text-placeholder cursor-grab active:cursor-grabbing z-20"
              {...attributes}
              {...listeners}
            >
              <GripVertical size={14} strokeWidth={1.75} />
            </div>
            <SectionToolbar
              onMove={onMove}
              onDuplicate={onDuplicate}
              onDelete={onDelete}
            />
          </>
        )}
        {renderSection(section, aiOn)}
      </div>
      {index < total - 1 && (
        <SectionInserter onInsert={onInsert} />
      )}
    </div>
  );
}


export default function Editor() {
  const { project, setProject, sections, setSections, reviewOpen, setReviewOpen } = useProject();
  const navigate = useNavigate();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = sections.findIndex(s => s.id === active.id);
    const newIndex = sections.findIndex(s => s.id === over.id);
    if (sections[oldIndex]?.locked || sections[newIndex]?.locked) return;
    setSections(arrayMove(sections, oldIndex, newIndex));
  };

  const moveSection = (index: number, dir: -1 | 1) => {
    const newIdx = index + dir;
    if (newIdx < 0 || newIdx >= sections.length) return;
    const copy = [...sections];
    [copy[index], copy[newIdx]] = [copy[newIdx], copy[index]];
    setSections(copy);
  };

  const duplicateSection = (index: number) => {
    const copy = [...sections];
    const dup = { ...copy[index], id: `${copy[index].type}_${Date.now()}` };
    copy.splice(index + 1, 0, dup);
    setSections(copy);
  };

  const deleteSection = (index: number) => {
    setSections(s => s.filter((_, i) => i !== index));
  };

  const insertSection = (afterIndex: number, type: string) => {
    const copy = [...sections];
    copy.splice(afterIndex + 1, 0, createSection(type));
    setSections(copy);
  };

  const isSidebarLayout = project.layout === 'sidebar_nav';

  const sectionList = (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
        {sections.map((section, i) => (
          <SortableSection
            key={section.id}
            section={section}
            index={i}
            total={sections.length}
            aiOn={project.aiAssist}
            onMove={dir => moveSection(i, dir)}
            onDuplicate={() => duplicateSection(i)}
            onDelete={() => deleteSection(i)}
            onInsert={type => insertSection(i, type)}
          />
        ))}
      </SortableContext>
    </DndContext>
  );

  const checklistItems = [
    { status: 'pass', text: 'Page follows approved recipe pattern' },
    { status: 'pass', text: 'Header and footer use global defaults' },
    { status: 'pass', text: 'Required ISI section is present' },
    { status: 'pass', text: 'Legal disclaimer matches approved version' },
    { status: 'warning', text: 'Hero image placeholder is empty — image required before submission' },
    { status: 'warning', text: 'CTA copy has not been validated against approved claims' },
    { status: 'warning', text: 'Feature section contains default placeholder text' },
    { status: 'fail', text: 'Alt text missing on 2 image elements' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopNav />
      <div className="flex-1 flex overflow-hidden pb-[52px]">
        <div className={`flex-1 flex justify-center py-8 overflow-y-auto transition-opacity ${reviewOpen ? 'opacity-60' : ''}`}>
          {isSidebarLayout ? (
            <div className="w-full max-w-[1200px] bg-card border border-border flex rounded overflow-hidden">
              <div className="w-[220px] shrink-0 border-r border-border p-5 bg-secondary/30">
                <div className="text-[11px] font-medium uppercase tracking-wider text-placeholder mb-3">Navigation</div>
                <SidebarNav />
              </div>
              <div className="flex-1 px-10 py-8 overflow-hidden">
                {sectionList}
              </div>
            </div>
          ) : (
            <div className="w-full max-w-[1100px] bg-card border border-border rounded px-10 py-8 overflow-hidden">
              {sectionList}
            </div>
          )}
        </div>

        {/* Review panel */}
        {reviewOpen && (
          <div className="w-[380px] shrink-0 bg-card border-l border-border p-8 flex flex-col overflow-y-auto">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-semibold text-foreground">Compliance review</h2>
                <p className="text-[13px] text-muted-foreground mt-1">Advisory check. Final approval happens during MLR review.</p>
              </div>
              <button className="text-muted-foreground hover:text-foreground" onClick={() => setReviewOpen(false)}>
                <XIcon size={18} strokeWidth={1.75} />
              </button>
            </div>

            <div className="mt-6 mb-6">
              <div className="w-full h-1.5 bg-border rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '72%' }} />
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-sm font-semibold text-foreground">72 / 100</span>
                <span className="text-sm text-warning">Needs attention</span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {checklistItems.map((item, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-2 py-3 border-b border-secondary ${
                    item.status !== 'pass' ? 'cursor-pointer hover:bg-secondary/50' : ''
                  }`}
                >
                  <div className="mt-0.5">
                    {item.status === 'pass' && <div className="w-4 h-4 rounded-full bg-success flex items-center justify-center"><Check size={10} strokeWidth={2.5} className="text-card" /></div>}
                    {item.status === 'warning' && <div className="w-4 h-4 rounded-full bg-warning flex items-center justify-center"><AlertTriangle size={10} strokeWidth={2.5} className="text-card" /></div>}
                    {item.status === 'fail' && <div className="w-4 h-4 rounded-full bg-destructive flex items-center justify-center"><XIcon size={10} strokeWidth={2.5} className="text-card" /></div>}
                  </div>
                  <span className="text-sm text-foreground">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-4 mt-4 flex justify-between">
              <button className="text-[13px] font-medium text-muted-foreground hover:underline" onClick={() => setReviewOpen(false)}>
                Back to editing
              </button>
              <button className="h-9 px-4 text-[13px] font-medium text-primary-foreground bg-primary rounded hover:opacity-90" onClick={() => navigate('/export')}>
                Submit
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Fixed bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 h-[52px] bg-card border-t border-border flex items-center justify-between px-6 z-30">
        <div className="flex items-center gap-2">
          <Sparkles size={16} strokeWidth={1.75} className="text-muted-foreground" />
          <span className="text-[13px] font-medium text-muted-foreground">AI Assist</span>
          <button
            className={`w-8 h-[18px] rounded-full relative transition-colors ${project.aiAssist ? 'bg-primary' : 'bg-border'}`}
            onClick={() => setProject(p => ({ ...p, aiAssist: !p.aiAssist }))}
          >
            <span className={`absolute top-[2px] w-[14px] h-[14px] rounded-full bg-card transition-transform ${project.aiAssist ? 'left-[16px]' : 'left-[2px]'}`} />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="h-9 px-4 text-[13px] font-medium text-foreground border border-border rounded bg-transparent hover:bg-secondary"
            onClick={() => setReviewOpen(o => !o)}
          >
            Review
          </button>
          <button
            className="h-9 px-4 text-[13px] font-medium text-primary-foreground bg-primary rounded hover:opacity-90"
            onClick={() => navigate('/export')}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
