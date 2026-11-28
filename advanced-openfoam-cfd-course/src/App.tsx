import { useRoute } from "./lib/hooks";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import { CurriculumList, ModulePage } from "./pages/Curriculum";
import { ProjectsList, ProjectPage } from "./pages/Projects";
import { ToolsPage, ReferencesPage } from "./pages/Reference";
import Handbook from "./pages/Handbook";
import Calculators from "./pages/Calculators";

export default function App() {
  const parts = useRoute();
  const [section, a, b] = parts;
  let page;
  switch (section) {
    case "curriculum":
      page = a ? <ModulePage id={a} /> : <CurriculumList />;
      break;
    case "projects":
      page = a ? <ProjectPage key={a} id={a} tab={b} /> : <ProjectsList />;
      break;
    case "tools":
      page = <ToolsPage />;
      break;
    case "handbook":
      page = <Handbook />;
      break;
    case "calculators":
      page = <Calculators />;
      break;
    case "references":
      page = <ReferencesPage />;
      break;
    default:
      page = <Home />;
  }
  return <Layout route={section ?? ""}>{page}</Layout>;
}
