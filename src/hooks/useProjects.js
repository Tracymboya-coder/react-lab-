import { useState } from "react";

export default function useProjects() {
  const [projects, setProjects] = useState([]);

  const addProject = (project) => {
    setProjects((prev) => [
      ...prev,
      { ...project, id: Date.now() }
    ]);
  };

  return { projects, addProject };
}