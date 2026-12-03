import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { MainLayout } from "./layouts/MainLayout";
import { Toaster } from "@/components/ui/toaster";
import { Journal } from "./pages/Journal";
import { ScrollToTop } from "./components/ScrollToTop";
import { JournalArticle } from "./pages/JournalArticle";
import { Projects } from "./pages/Projects";
import { ProjectDetail } from "./pages/ProjectDetail";


function App() {
  return (
    <BrowserRouter>
     <ScrollToTop />
      <Toaster />

      <Routes>
        <Route element={<MainLayout />}>

          <Route index element={<Home />} />

          <Route path="journal" element={<Journal />} />

          <Route
            path="journal/:slug"
            element={<JournalArticle />}
          />
          <Route path="projects" element={<Projects />} />
          <Route path="*" element={<NotFound />} />
          <Route
            path="projects/:slug"
            element={<ProjectDetail />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;