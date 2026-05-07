import { useState } from 'react'

function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your message. We will get back to you soon!')
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <div>
      {/* Hero Section */}
      <section style={{
        position: 'relative',
        minHeight: '40vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #f8fafc 100%)'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '120px 24px 60px', textAlign: 'center' }}>
          <h1 style={{ fontSize: 'clamp(40px, 8vw, 56px)', fontWeight: 'bold', color: '#1f2937', marginBottom: '24px' }}>
            Contact <span style={{ background: 'linear-gradient(135deg, #2563eb, #4f46e5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Us</span>
          </h1>
          <p style={{ fontSize: '20px', color: '#4b5563', maxWidth: '600px', margin: '0 auto' }}>
            Get in touch with our team for inquiries and support
          </p>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section style={{ padding: '80px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '48px' }}>
            {/* Contact Form */}
            <div>
              <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937', marginBottom: '24px' }}>Send us a Message</h2>
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#374151', fontWeight: '500' }}>Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '8px',
                      fontSize: '16px'
                    }}
                  />
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#374151', fontWeight: '500' }}>Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '8px',
                      fontSize: '16px'
                    }}
                  />
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#374151', fontWeight: '500' }}>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '8px',
                      fontSize: '16px'
                    }}
                  />
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', color: '#374151', fontWeight: '500' }}>Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '8px',
                      fontSize: '16px',
                      resize: 'vertical'
                    }}
                  ></textarea>
                </div>
                <button
                  type="submit"
                  style={{
                    background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
                    color: 'white',
                    padding: '14px 32px',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    width: '100%'
                  }}
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937', marginBottom: '24px' }}>Contact Information</h2>
              <div style={{ marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                  <div style={{ width: '48px', height: '48px', background: '#dbeafe', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <i className="fas fa-phone-alt" style={{ color: '#2563eb', fontSize: '20px' }}></i>
                  </div>
                  <div>
                    <h3 style={{ fontWeight: '600', marginBottom: '4px', color: '#1f2937' }}>Phone</h3>
                    <p style={{ color: '#6b7280' }}>+91 8428020327</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                  <div style={{ width: '48px', height: '48px', background: '#dbeafe', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <i className="fas fa-envelope" style={{ color: '#2563eb', fontSize: '20px' }}></i>
                  </div>
                  <div>
                    <h3 style={{ fontWeight: '600', marginBottom: '4px', color: '#1f2937' }}>Email</h3>
                    <p style={{ color: '#6b7280' }}>info@zoeoneindustries.com</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                  <div style={{ width: '48px', height: '48px', background: '#dbeafe', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <i className="fas fa-map-marker-alt" style={{ color: '#2563eb', fontSize: '20px' }}></i>
                  </div>
                  <div>
                    <h3 style={{ fontWeight: '600', marginBottom: '4px', color: '#1f2937' }}>India Office</h3>
                    <p style={{ color: '#6b7280' }}>No. 5, SF No. 16/2A1, SIDCO Industrial Estate, Zuzuvadi, Sipcot Phase I, Hosur, TN 635126</p>
                  </div>
                </div>
              </div>

              {/* Map with updated location */}
              <div style={{ 
                marginTop: '32px', 
                borderRadius: '16px', 
                overflow: 'hidden', 
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                height: '300px'
              }}>
                <iframe
                  title="3DE Tech Prototype Office Location"
                  src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d231.80467414063932!2d77.7900733675858!3d12.760419476826568!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1778156267036!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactUs