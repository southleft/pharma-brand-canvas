import { useNavigate, useLocation } from 'react-router-dom';
import { Pencil, Sparkles } from 'lucide-react';
import { useProject } from '@/context/ProjectContext';
import { useState } from 'react';

export default function TopNav() {
  const { project, setProject, setReviewOpen } = useProject();
  const navigate = useNavigate();
  const location = useLocation();
  const isExport = location.pathname === '/export';
  const [editing, setEditing] = useState(false);

  return (
    <div className="h-[52px] bg-card border-b border-border flex items-center px-4 shrink-0">
      <span className="text-[15px] font-semibold text-foreground select-none cursor-pointer" onClick={() => navigate('/')}>
        Brand Canvas
      </span>

      <div className="absolute left-1/2 -translate-x-1/2">
        {!isExport && (
          <div className="flex items-center gap-1.5 group cursor-pointer" onClick={() => setEditing(true)}>
            {editing ? (
              <input
                autoFocus
                className="text-sm font-medium text-foreground bg-transparent border-b border-primary outline-none text-center"
                value={project.name || 'Untitled Project'}
                onChange={e => setProject(p => ({ ...p, name: e.target.value }))}
                onBlur={() => setEditing(false)}
                onKeyDown={e => e.key === 'Enter' && setEditing(false)}
              />
            ) : (
              <>
                <span className="text-sm font-medium text-foreground">
                  {project.name || 'Untitled Project'}
                </span>
                <Pencil size={14} strokeWidth={1.75} className="text-muted-foreground opacity-0 group-hover:opacity-100" />
              </>
            )}
          </div>
        )}
      </div>

      {isExport && (
        <button
          className="h-9 px-4 text-[13px] font-medium text-muted-foreground hover:underline"
          onClick={() => navigate('/')}
        >
          New project
        </button>
      )}
    </div>
  );
}
