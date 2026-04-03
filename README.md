# Brand Canvas

A visual composer prototype for assembling web pages from pre-approved design components ("recipes") in a regulated pharmaceutical environment. Built as a clickable, semi-functional demo for a Fortune 500 pharma company.

Brand Canvas replaces the traditional Word-based manuscript workflow with an in-context, WYSIWYG authoring tool. Users build pages from approved recipes and components, rearrange and edit content, and receive continuous compliance feedback — all within a single interface.

## What It Does

Brand Canvas walks through a 5-screen editorial workflow:

1. **Project Setup** (`/`) — Create a new project by selecting a brand (Cosentyx, Entresto, Kesimpta, Pluvicto), page type, and optional content brief. Recent projects are listed below the form for quick access.

2. **Layout Selection** (`/select-layout`) — Choose from four page layout recipes: Standard Marketing, Sidebar Navigation, Two-Column Feature, or Minimal Landing. Each layout comes with a pre-configured set of content sections.

3. **Visual Editor** (`/editor`) — The primary screen. A centered page canvas displays a stack of editable content sections (hero, feature grid, CTA banner, legal/ISI, etc.). Sections can be reordered, duplicated, deleted, or added via a component picker. Text is editable inline. An optional AI Assist toggle shows hardcoded content suggestions. Locked sections (header, footer) indicate globally managed elements.

4. **Compliance Review** (`/review`) — A slide-in panel overlays the editor with an advisory compliance checklist. Items are scored as pass, warning, or fail. Clicking a flagged item highlights the corresponding section in the editor.

5. **Export & Handoff** (`/export`) — A summary screen showing the project details, compliance score, target platform readiness (Drupal, iCVA, Email), and a collapsible JSON output preview of the structured page definition.

## Key Concepts

- **Freedom within guardrails** — Users build from approved recipes and components. The system keeps content within compliant patterns while allowing editorial flexibility.
- **Compliance is continuous** — Review happens during authoring, not weeks later in a separate workflow.
- **Platform-agnostic output** — The tool produces structured JSON that can feed Drupal, iCVA, or other downstream platforms.
- **AI is optional** — The tool works without any AI features. AI suggestions enhance the flow but are never required.

## Tech Stack

- **React 18** with TypeScript
- **Vite** for development and bundling
- **Tailwind CSS** with custom design tokens (warm neutrals, DM Sans typography, 3px border-radius)
- **React Router** for screen navigation
- **@dnd-kit** for section drag-and-drop reordering
- **Lucide React** for icons
- **Sonner** for toast notifications

All state is in-memory (React Context + useState). No backend, no database, no persistence.

## Local Development

### Prerequisites

- **Node.js** 18+ (or **Bun**)
- **npm**, **yarn**, **pnpm**, or **bun** as your package manager

### Setup

```bash
# Clone the repository
git clone <repo-url>
cd pharma-brand-canvas

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be available at `http://localhost:8080`.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server on port 8080 |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run test` | Run tests with Vitest |
| `npm run test:watch` | Run tests in watch mode |

### Deployment

The app is deploy-ready for Vercel or any static hosting platform. Run `npm run build` and serve the `dist/` directory.
