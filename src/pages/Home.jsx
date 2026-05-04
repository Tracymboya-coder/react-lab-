import React from "react";
import ProjectCard from "../components/ProjectCard";

function Home({ projects }) {
  return (
    <div>
      {/* Hero Section */}
      <div className="hero">
        <h1>Welcome to My Portfolio</h1>
        <p>Explore my latest projects and work with me.</p>
      </div>

      {/* Projects Grid */}
      <div className="grid">
        {projects.length === 0 ? (
          <p>No projects yet. Check back soon!</p>
        ) : (
          projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))
        )}
      </div>
    </div>
  );
}

export default Home;