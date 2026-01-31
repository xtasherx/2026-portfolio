import './About.css'
import profileImage from '../assets/nobg.png'

function About() {
  return (
    <section id="about" className="section">
      <div className="section-content">
        <div className="about-content">
          <div className="about-text">
            <p className="greeting">Hi! I'm</p>
            <h1 className="logo-name">
              <span className="logo-bracket">&lt;</span>
              <span>Natasha Harrington</span>
              <span className="logo-bracket">/&gt;</span>
            </h1>
            <p className="subtitle">I'm a full-stack software engineer who likes building clean, usable interfaces and figuring out how things work. I enjoy the challenge of taking an idea and turning it into something people can actually use. When I'm not coding, you'll find me playing video games, reading sci-fi, or tending to my ever growing plant collection.</p>
          </div>
          <div className="about-image">
            <img src={profileImage} alt="Natasha Harrington" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
