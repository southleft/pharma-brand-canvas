import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProject, getSectionsForLayout } from '@/context/ProjectContext';
import TopNav from '@/components/TopNav';

const layouts = [
  { id: 'standard_marketing', name: 'Standard Marketing Page', sections: 6, desc: 'Full-width hero, 3-column block, CTA bar, footer', blocks: [[100],[33,33,34],[100],[100]] },
  { id: 'sidebar_nav', name: 'Sidebar Navigation', sections: 5, desc: 'Left nav column, stacked content blocks', blocks: [[25,75],[25,75],[25,75]] },
  { id: 'two_column', name: 'Two-Column Feature', sections: 7, desc: 'Hero, then alternating 50/50 image+text blocks', blocks: [[100],[50,50],[50,50],[100]] },
  { id: 'minimal_landing', name: 'Minimal Landing', sections: 4, desc: 'Hero, single content block, CTA, footer', blocks: [[100],[100],[100]] },
];

function LayoutThumbnail({ blocks }: { blocks: number[][] }) {
  return (
    <svg viewBox="0 0 200 120" className="w-full h-[120px]" fill="none">
      <rect width="200" height="120" rx="2" fill="hsl(40 7% 97%)" />
      {blocks.map((row, ri) => {
        const y = 8 + ri * (96 / blocks.length + 4);
        const h = 96 / blocks.length - 4;
        let x = 8;
        return row.map((w, ci) => {
          const width = (184 * w) / 100 - (row.length > 1 ? 4 : 0);
          const rect = <rect key={`${ri}-${ci}`} x={x} y={y} width={width} height={h} rx="2" fill="hsl(30 10% 90%)" />;
          x += width + 4;
          return rect;
        });
      })}
    </svg>
  );
}

export default function LayoutSelection() {
  const { project, setProject, setSections } = useProject();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string | null>(project.layout);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopNav />
      <div className="flex flex-1">
        {/* Sidebar */}
        <div className="w-[220px] bg-secondary border-r border-border p-4 shrink-0">
          <div className="text-sm font-semibold text-foreground">{project.name || 'Untitled Project'}</div>
          <div className="text-[13px] text-muted-foreground mt-0.5">{project.brand || 'No brand'} · {project.pageType || 'No type'}</div>
          <div className="border-t border-border my-4" />
          <span className="section-label">Setup</span>
          <div className="mt-2 flex flex-col gap-1">
            <div className="text-sm font-medium text-foreground">1. Choose layout</div>
            <div className="text-sm text-placeholder">2. Edit content</div>
          </div>
        </div>

        {/* Main */}
        <div className="flex-1 p-10">
          <h1 className="text-[22px] font-semibold text-foreground">Choose a layout</h1>
          <p className="text-sm text-muted-foreground mt-1 mb-8">Select a page recipe. You can rearrange and add sections after.</p>

          <div className="grid grid-cols-4 gap-4 max-w-[1100px]">
            {layouts.map(l => (
              <div
                key={l.id}
                className={`bg-card border rounded p-4 cursor-pointer transition-colors ${
                  selected === l.id ? 'border-primary border-2 bg-[rgba(43,93,245,0.03)]' : 'border-border hover:border-primary'
                }`}
                onClick={() => setSelected(l.id)}
              >
                {project.layout === l.id && (
                  <span className="text-xs font-medium text-primary mb-1 block">Suggested</span>
                )}
                <LayoutThumbnail blocks={l.blocks} />
                <div className="mt-3 text-sm font-medium text-foreground">{l.name}</div>
                <div className="text-[13px] text-muted-foreground">{l.sections} sections</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="h-14 bg-card border-t border-border flex items-center justify-end px-6 shrink-0">
        <button
          className={`h-9 px-4 text-[13px] font-medium rounded ${
            selected ? 'bg-primary text-primary-foreground hover:opacity-90' : 'bg-border text-placeholder cursor-not-allowed'
          }`}
          disabled={!selected}
          onClick={() => {
            setProject(p => ({ ...p, layout: selected }));
            setSections(getSectionsForLayout(selected!));
            navigate('/editor');
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
