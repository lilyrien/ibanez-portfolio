
const projects = [
  {
    title: 'BayanAlert',
    category: 'COMMUNITY SYSTEM',
    initials: 'BA',
    description:
      'A web-based community emergency reporting and response system designed to help residents report incidents and improve communication with barangay officials.',
  },
  {
    title: 'Student Academic Progress System',
    category: 'ACADEMIC SYSTEM',
    initials: 'SAP',
    description:
      'A web-based system designed to monitor student academic performance, track progress, and organize academic information.',
  },
  {
    title: 'Personal Portfolio',
    category: 'WEB DEVELOPMENT',
    initials: 'PI',
    description:
      'A personal portfolio website that presents my background, technical skills, projects, and journey as an Information Technology student.',
  },
]

function Projects() {
  return (
    <section className="page-section projects-page">
      <div className="page-heading">
        <p className="eyebrow">MY WORK</p>
        <h1>My Projects</h1>
        <p>
          Here are some of my projects and concepts that
          showcase my interests and learning in Information Technology.
        </p>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-banner">
              <span>{project.initials}</span>
              <p>{project.category}</p>
            </div>

            <div className="project-card-content">
              <p className="project-category">{project.category}</p>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
