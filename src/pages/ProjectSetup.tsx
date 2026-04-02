import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProject } from '@/context/ProjectContext';

const recentProjects = [
  { name: 'Entresto HCP Portal Refresh', type: 'HCP Resource Page', date: 'Mar 18, 2026', brand: 'Entresto', pageType: 'HCP Resource Page' },
  { name: 'Kesimpta Patient Landing Page', type: 'Campaign Landing Page', date: 'Mar 5, 2026', brand: 'Kesimpta', pageType: 'Campaign Landing Page' },
  { name: 'Pluvicto Conference Microsite', type: 'Marketing Homepage', date: 'Feb 22, 2026', brand: 'Pluvicto', pageType: 'Marketing Homepage' },
];

export default function ProjectSetup() {
  const { setProject } = useProject();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [pageType, setPageType] = useState('');
  const [brand, setBrand] = useState('');
  const [brief, setBrief] = useState('');

  const save = (suggested: boolean) => {
    setProject(p => ({
      ...p,
      name: name || 'Cosentyx Marketing Homepage Q2',
      pageType: pageType || 'Marketing Homepage',
      brand: brand || 'Cosentyx',
      brief,
      layout: suggested ? 'standard_marketing' : null,
    }));
    navigate('/select-layout');
  };

  const selectClasses = "h-9 w-full border border-border-subtle rounded bg-card px-3 text-sm text-foreground appearance-none cursor-pointer";

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center">
      <span className="text-lg font-semibold text-foreground mb-10">Brand Canvas</span>

      <div className="w-full max-w-[520px] bg-card border border-border rounded p-8">
        <h1 className="text-[22px] font-semibold text-foreground">New project</h1>
        <p className="text-sm text-muted-foreground mt-1 mb-6">Configure your page, or skip to a blank canvas.</p>

        <div className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Project name</label>
            <input
              className="h-9 w-full border border-border-subtle rounded bg-card px-3 text-sm text-foreground placeholder:text-placeholder"
              placeholder="e.g., Cosentyx HCP Homepage Q2"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Page type</label>
            <select className={selectClasses} value={pageType} onChange={e => setPageType(e.target.value)}>
              <option value="">Select page type</option>
              <option>Marketing Homepage</option>
              <option>HCP Resource Page</option>
              <option>Product Landing Page</option>
              <option>Campaign Landing Page</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Brand</label>
            <select className={selectClasses} value={brand} onChange={e => setBrand(e.target.value)}>
              <option value="">Select brand</option>
              <option>Cosentyx</option>
              <option>Entresto</option>
              <option>Kesimpta</option>
              <option>Pluvicto</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Brief (optional)</label>
            <textarea
              className="w-full border border-border-subtle rounded bg-card px-3 py-2 text-sm text-foreground placeholder:text-placeholder resize-none"
              rows={3}
              placeholder="Describe what you're building or paste a content brief..."
              value={brief}
              onChange={e => setBrief(e.target.value)}
            />
          </div>
        </div>

        <div className="flex justify-between items-center mt-6">
          <button className="text-[13px] font-medium text-muted-foreground hover:underline" onClick={() => save(false)}>
            Start from blank
          </button>
          <button className="h-9 px-4 text-[13px] font-medium text-primary-foreground bg-primary rounded hover:opacity-90" onClick={() => save(true)}>
            Start with suggestions
          </button>
        </div>
      </div>

      <div className="w-full max-w-[520px] mt-10">
        <span className="section-label">Recent projects</span>
        <div className="mt-3">
          {recentProjects.map((p, i) => (
            <div
              key={i}
              className="flex items-center py-2.5 border-b border-border cursor-pointer hover:bg-secondary/50"
              onClick={() => {
                setProject(prev => ({
                  ...prev,
                  name: p.name,
                  pageType: p.pageType,
                  brand: p.brand,
                  brief: '',
                  layout: 'standard_marketing',
                }));
                navigate('/select-layout');
              }}
            >
              <span className="text-sm font-medium text-foreground">{p.name}</span>
              <span className="text-sm text-muted-foreground mx-2">·</span>
              <span className="text-sm text-muted-foreground">{p.type}</span>
              <span className="ml-auto text-sm text-placeholder">{p.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
