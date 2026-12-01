
import { Link } from 'react-router-dom'
import profilePhoto from '../assets/profile.jpg'

function Home() {
  return (
    <section className="home-page page-section">
      <div className="welcome-content">
        <p className="eyebrow">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>Jethro Maverick B. Ibanez.</span>
        </h1>

        <p className="student-details">
          Bachelor of Science in Information Technology
          <br />
          BSIT 3D · Gordon College
        </p>

        <p className="intro-text">
          I am an aspiring IT professional with an interest
          in web development, programming, and technology.
          I enjoy learning new skills, exploring different
          technologies, and creating solutions that can
          help solve everyday problems.
        </p>

        <div className="button-group">
          <Link className="button" to="/about">
            About Me
          </Link>

          <Link className="text-link" to="/projects">
            Explore My Projects →
          </Link>
        </div>

        <div className="home-social">
          <Link to="/contact">Get in Touch ↗</Link>
        </div>
      </div>

      <div className="profile-placeholder">
        <img
          src={profilePhoto}
          alt="Jethro Ibanez"
          className="profile-photo"
        />

        <p>BSIT Student · Aspiring IT Professional</p>
      </div>
    </section>
  )
}

export default Home
