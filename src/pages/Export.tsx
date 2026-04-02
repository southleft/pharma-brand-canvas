import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProject } from '@/context/ProjectContext';
import TopNav from '@/components/TopNav';
import { Check, ChevronRight } from 'lucide-react';

const jsonOutput = `{
  "page": {
    "type": "marketing_homepage",
    "brand": "cosentyx",
    "layout": "standard_marketing",
    "compliance_score": 72,
    "sections": [
      {
        "type": "hero",
        "headline": "Headline goes here",
        "subheadline": "Supporting copy for the hero section.",
        "cta": { "text": "Learn More", "url": "" },
        "image": null
      },
      {
        "type": "feature_grid",
        "columns": 3,
        "items": [
          { "icon": null, "title": "Feature title", "body": "Brief description..." },
          { "icon": null, "title": "Feature title", "body": "Brief description..." },
          { "icon": null, "title": "Feature title", "body": "Brief description..." }
        ]
      },
      {
        "type": "cta_banner",
        "headline": "Ready to get started?",
        "cta": { "text": "Get Started", "url": "" }
      },
      {
        "type": "legal_isi",
        "locked": true,
        "content": "Important Safety Information..."
      }
    ]
  }
}`;

const summaryRows = [
  { label: 'Project', value: 'Cosentyx Marketing Homepage Q2' },
  { label: 'Page type', value: 'Marketing Homepage' },
  { label: 'Brand', value: 'Cosentyx' },
  { label: 'Sections', value: '6' },
  { label: 'Compliance score', value: '72 / 100' },
  { label: 'Submitted', value: 'April 1, 2026' },
];

const platforms = [
  { name: 'Drupal / Web', status: 'Ready' },
  { name: 'iCVA', status: 'Coming soon' },
  { name: 'Email / Activator', status: 'Coming soon' },
];

export default function Export() {
  const navigate = useNavigate();
  const [jsonOpen, setJsonOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopNav />
      <div className="flex-1 flex justify-center pt-10">
        <div className="w-full max-w-[520px]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-success flex items-center justify-center">
              <Check size={16} strokeWidth={2.5} className="text-card" />
            </div>
            <h1 className="text-[22px] font-semibold text-foreground">Submitted for review</h1>
          </div>
          <p className="text-sm text-muted-foreground mt-2 mb-8">
            Your page definition has been exported. It's ready for platform assembly and MLR review.
          </p>

          {/* Summary card */}
          <div className="bg-card border border-border rounded p-5 mb-6">
            {summaryRows.map((r, i) => (
              <div key={i} className="flex justify-between py-1.5">
                <span className="text-xs uppercase font-medium text-placeholder tracking-wide">{r.label}</span>
                <span className="text-sm text-foreground">{r.value}</span>
              </div>
            ))}
          </div>

          {/* Platforms */}
          <div className="mb-6">
            <span className="section-label">Platforms</span>
            <div className="mt-3">
              {platforms.map((p, i) => (
                <div key={i} className="flex items-center justify-between py-2.5 border-b border-secondary">
                  <span className="text-sm font-medium text-foreground">{p.name}</span>
                  <span className={`text-xs font-medium px-1.5 py-0.5 rounded ${
                    p.status === 'Ready'
                      ? 'text-success bg-[rgba(45,125,70,0.08)]'
                      : 'text-muted-foreground bg-secondary'
                  }`}>
                    {p.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* JSON */}
          <div className="mb-8">
            <button
              className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
              onClick={() => setJsonOpen(!jsonOpen)}
            >
              <ChevronRight size={16} strokeWidth={1.75} className={`transition-transform ${jsonOpen ? 'rotate-90' : ''}`} />
              View JSON output
            </button>
            {jsonOpen && (
              <pre className="mt-3 bg-secondary p-4 rounded border border-border text-[13px] text-foreground font-mono overflow-x-auto whitespace-pre">
                {jsonOutput}
              </pre>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              className="h-9 px-4 text-[13px] font-medium text-foreground border border-border-subtle rounded bg-transparent hover:bg-secondary"
              onClick={() => navigate('/')}
            >
              Start new project
            </button>
            <button
              className="text-[13px] font-medium text-muted-foreground hover:underline"
              onClick={() => navigate('/editor')}
            >
              Back to editor
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
