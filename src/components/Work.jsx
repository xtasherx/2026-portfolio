import './Work.css'

function Work() {
  const projects = Array.from({ length: 9 }, (_, i) => ({
    id: i + 1,
    title: `Project ${i + 1}`,
    description: 'Project description goes here. Add details about the technologies used and the problem solved.',
    image: `https://via.placeholder.com/400x300/cccccc/666666?text=Project+${i + 1}`
  }))

  return (
    <section id="work" className="section work-section">
      <div className="section-content">
        <h2>Work</h2>
        <div className="work-grid">
          {projects.map(project => (
            <div key={project.id} className="work-card">
              <img src={project.image} alt={project.title} />
              <div className="card-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Work
