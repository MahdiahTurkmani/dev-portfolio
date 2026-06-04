import { useState } from "react";

function Projects() {

  const allProjects = [
    {
      id: 1,
      name: "Developer Portfolio",
      description: "Advanced React Portfolio",
      tech: "React",
      featured: true
    },
    {
      id: 2,
      name: "School Portal",
      description: "Student Management System",
      tech: "JavaScript",
      featured: false
    },
    {
      id: 3,
      name: "Invoice App",
      description: "Freelance Invoice Manager",
      tech: "React",
      featured: true
    }
  ];

  const [filter, setFilter] = useState("All");
  const [openProject, setOpenProject] = useState(null);

  const filteredProjects =
    filter === "All"
      ? allProjects
      : allProjects.filter(
          (project) => project.tech === filter
        );

  return (
    <section id="projects">

      <h2>Projects</h2>

      <div className="filter-buttons">

        <button onClick={() => setFilter("All")}>
          All
        </button>

        <button onClick={() => setFilter("React")}>
          React
        </button>

        <button onClick={() => setFilter("JavaScript")}>
          JavaScript
        </button>

      </div>

      {filteredProjects.map((project) => (
        <div
          key={project.id}
          className="project-card"
        >

          <h3>
            {project.name}

            {project.featured && (
              <span className="featured-badge">
                ⭐ Featured
              </span>
            )}
          </h3>

          <p>{project.tech}</p>

          <button
            onClick={() =>
              setOpenProject(
                openProject === project.id
                  ? null
                  : project.id
              )
            }
          >
            View Details
          </button>

          {openProject === project.id && (
            <div className="details">
              <p>{project.description}</p>
            </div>
          )}

        </div>
      ))}
    </section>
  );
}

export default Projects;