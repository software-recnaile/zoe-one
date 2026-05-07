function Careers() {
  const positions = [
    {
      title: "Senior Injection Molding Engineer",
      location: "Hosur, India",
      type: "Full-time",
      experience: "5-8 years",
      description: "Looking for an experienced molding engineer to lead our production team."
    },
    {
      title: "3D Printing Specialist",
      location: "Singapore",
      type: "Full-time",
      experience: "3-5 years",
      description: "Seeking expert in SLA/DLP/FDM technologies for rapid prototyping."
    },
    {
      title: "Quality Assurance Manager",
      location: "Hosur, India",
      type: "Full-time",
      experience: "7-10 years",
      description: "ISO 9001 certified professional to manage quality systems."
    },
    {
      title: "Sales & Business Development",
      location: "Singapore",
      type: "Full-time",
      experience: "4-6 years",
      description: "Drive growth in APAC region for manufacturing services."
    },
    {
      title: "CAD/CAM Designer",
      location: "Hosur, India",
      type: "Full-time",
      experience: "2-4 years",
      description: "Expert in SolidWorks, AutoCAD for mold design."
    },
    {
      title: "Production Supervisor",
      location: "Hosur, India",
      type: "Full-time",
      experience: "5-7 years",
      description: "Lead shift operations for injection molding floor."
    }
  ]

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
            Join Our <span style={{ background: 'linear-gradient(135deg, #2563eb, #4f46e5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Team</span>
          </h1>
          <p style={{ fontSize: '20px', color: '#4b5563', maxWidth: '600px', margin: '0 auto' }}>
            Build your career with innovative manufacturing leaders
          </p>
        </div>
      </section>

      {/* Why Join Us */}
      <section style={{ padding: '60px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>Why Join 3DE Tech Proto?</h2>
            <div style={{ width: '80px', height: '4px', background: 'linear-gradient(90deg, #2563eb, #4f46e5)', margin: '0 auto' }}></div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '32px' }}>
            {[
              { icon: "rocket", title: "Innovation First", desc: "Work with cutting-edge technology" },
              { icon: "users", title: "Collaborative Culture", desc: "Team-oriented environment" },
              { icon: "chart-line", title: "Growth Opportunities", desc: "Continuous learning & development" },
              { icon: "heart", title: "Great Benefits", desc: "Competitive compensation package" }
            ].map((item, idx) => (
              <div key={idx} style={{ textAlign: 'center', padding: '24px' }}>
                <i className={`fas fa-${item.icon}`} style={{ fontSize: '40px', color: '#2563eb', marginBottom: '16px' }}></i>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px', color: '#1f2937' }}>{item.title}</h3>
                <p style={{ color: '#6b7280', fontSize: '14px' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section style={{ padding: '60px 24px 80px', background: '#f8fafc' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '32px', fontWeight: 'bold', textAlign: 'center', color: '#1f2937', marginBottom: '48px' }}>Open Positions</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px' }}>
            {positions.map((position, idx) => (
              <div key={idx} style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0' }}>
                <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px' }}>{position.title}</h3>
                <div style={{ display: 'flex', gap: '16px', marginBottom: '12px', fontSize: '14px' }}>
                  <span style={{ color: '#2563eb' }}><i className="fas fa-map-marker-alt" style={{ marginRight: '4px' }}></i> {position.location}</span>
                  <span style={{ color: '#6b7280' }}><i className="fas fa-clock" style={{ marginRight: '4px' }}></i> {position.type}</span>
                </div>
                <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '8px' }}>
                  <strong>Experience:</strong> {position.experience}
                </p>
                <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '20px', lineHeight: '1.5' }}>
                  {position.description}
                </p>
                <button style={{
                  background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
                  color: 'white',
                  padding: '10px 24px',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  width: '100%'
                }}>
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section style={{ padding: '60px 24px', background: '#ffffff', textAlign: 'center' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>How to Apply</h2>
          <p style={{ color: '#6b7280', marginBottom: '24px', lineHeight: '1.6' }}>
            Send your resume and cover letter to <strong style={{ color: '#2563eb' }}>careers@3dtechproto.com</strong> with the position title in the subject line.
          </p>
          <div style={{ background: '#f1f5f9', padding: '24px', borderRadius: '12px' }}>
            <i className="fas fa-envelope" style={{ fontSize: '32px', color: '#2563eb', marginBottom: '12px' }}></i>
            <p style={{ color: '#374151' }}>
              <strong>Email:</strong> careers@3dtechproto.com
            </p>
            <p style={{ color: '#6b7280', fontSize: '14px', marginTop: '12px' }}>
              We review applications within 5-7 business days
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Careers