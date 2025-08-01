function Projects() {
  const projects = [
  {
    title: "Bharath",
    desc: "An informational website that showcases India's rich heritage and culture through engaging content and visuals."
  },
  {
    title: "Word Scramble Game",
    desc: "A fun word game using JavaScript to test vocabulary and logic."
  },
  {
    title: "Online File Tracking System",
    desc: "A web-based application that allows users to digitally track and manage files efficiently."
  }
];


  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="projects">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
