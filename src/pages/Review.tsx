import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProject } from '@/context/ProjectContext';
import TopNav from '@/components/TopNav';
import { Check, AlertTriangle, X as XIcon, X } from 'lucide-react';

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

function StatusIcon({ status }: { status: string }) {
  if (status === 'pass') return <div className="w-4 h-4 rounded-full bg-success flex items-center justify-center"><Check size={10} strokeWidth={2.5} className="text-card" /></div>;
  if (status === 'warning') return <div className="w-4 h-4 rounded-full bg-warning flex items-center justify-center"><AlertTriangle size={10} strokeWidth={2.5} className="text-card" /></div>;
  return <div className="w-4 h-4 rounded-full bg-destructive flex items-center justify-center"><XIcon size={10} strokeWidth={2.5} className="text-card" /></div>;
}

export default function Review() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(true);

  if (!open) {
    navigate('/editor');
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <TopNav />
      <div className="flex-1 flex">
        {/* Editor dim */}
        <div className="flex-1 bg-background" style={{ opacity: 0.6 }}>
          <div className="flex items-center justify-center h-full text-placeholder text-sm">
            Editor content
          </div>
        </div>

        {/* Review panel */}
        <div className="w-[35%] min-w-[380px] bg-card border-l border-border p-8 flex flex-col">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Compliance review</h2>
              <p className="text-[13px] text-muted-foreground mt-1">Advisory check. Final approval happens during MLR review.</p>
            </div>
            <button className="text-muted-foreground hover:text-foreground" onClick={() => setOpen(false)}>
              <X size={18} strokeWidth={1.75} />
            </button>
          </div>

          {/* Score */}
          <div className="mt-6 mb-6">
            <div className="w-full h-1.5 bg-border rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: '72%' }} />
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-sm font-semibold text-foreground">72 / 100</span>
              <span className="text-sm text-warning">Needs attention</span>
            </div>
          </div>

          {/* Checklist */}
          <div className="flex-1 overflow-y-auto">
            {checklistItems.map((item, i) => (
              <div
                key={i}
                className={`flex items-start gap-2 py-3 border-b border-secondary ${
                  item.status !== 'pass' ? 'cursor-pointer hover:bg-secondary/50' : ''
                }`}
              >
                <div className="mt-0.5"><StatusIcon status={item.status} /></div>
                <span className="text-sm text-foreground">{item.text}</span>
              </div>
            ))}
          </div>

          {/* Bottom */}
          <div className="border-t border-border pt-4 mt-4 flex justify-between">
            <button className="text-[13px] font-medium text-muted-foreground hover:underline" onClick={() => navigate('/editor')}>
              Back to editing
            </button>
            <button className="h-9 px-4 text-[13px] font-medium text-primary-foreground bg-primary rounded hover:opacity-90" onClick={() => navigate('/export')}>
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
