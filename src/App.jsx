import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home";
import AddProject from "./pages/AddProject";
import ProjectDetails from "./pages/ProjectDetails";
import useProjects from "./hooks/useProjects";

function App() {
  const { projects, addProject } = useProjects();

  return (
    <BrowserRouter>
      <Navbar />

      <div className="container">
        <Routes>
          <Route path="/" element={<Home projects={projects} />} />
          <Route
            path="/add"
            element={<AddProject addProject={addProject} />}
          />
          <Route
            path="/project/:id"
            element={<ProjectDetails projects={projects} />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;