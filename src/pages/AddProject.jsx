import ProjectForm from "../components/ProjectForm";
import { useNavigate } from "react-router-dom";

function AddProject({ addProject }) {
  const navigate = useNavigate();

  const handleAdd = (project) => {
    addProject(project);
    navigate("/");
  };

  return (
    <div>
      <h1>Add Project</h1>
      <ProjectForm addProject={handleAdd} />
    </div>
  );
}

export default AddProject;