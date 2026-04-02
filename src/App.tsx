import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { ProjectProvider } from "@/context/ProjectContext";
import ProjectSetup from "./pages/ProjectSetup";
import LayoutSelection from "./pages/LayoutSelection";
import Editor from "./pages/Editor";
import Review from "./pages/Review";
import Export from "./pages/Export";
import NotFound from "./pages/NotFound";

const App = () => (
  <ProjectProvider>
    <Sonner />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProjectSetup />} />
        <Route path="/select-layout" element={<LayoutSelection />} />
        <Route path="/editor" element={<Editor />} />
        <Route path="/review" element={<Review />} />
        <Route path="/export" element={<Export />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </ProjectProvider>
);

export default App;
