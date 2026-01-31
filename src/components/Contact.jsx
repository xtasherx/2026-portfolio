import './Contact.css'
import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="section-content">
        <h3 className="contact-intro">Interested in working together or just want to say hello? Share a few details using the form below and I'll be in touch. </h3>
        {submitted ? (
          <div className="thank-you-message">
            <p>Thanks {formData.name}!</p>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className={`form-group floating-label ${formData.name ? 'has-value' : ''}`}> 
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                autoComplete="off"
              />
              <label htmlFor="name">Name</label>
            </div>
            <div className={`form-group floating-label ${formData.email ? 'has-value' : ''}`}> 
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="off"
              />
              <label htmlFor="email">Email</label>
            </div>
            <div className={`form-group floating-label ${formData.message ? 'has-value' : ''}`}> 
              <textarea
                id="message"
                name="message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                required
                autoComplete="off"
              ></textarea>
              <label htmlFor="message">Message</label>
            </div>
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        )}
      </div>
    </section>
  )
}

export default Contact
