function AboutUs() {
  return (
    <div>
      {/* Hero Section */}
      <section style={{
        position: 'relative',
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #f8fafc 100%)'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '120px 24px 80px', textAlign: 'center' }}>
          <h1 style={{ fontSize: 'clamp(40px, 8vw, 56px)', fontWeight: 'bold', color: '#1f2937', marginBottom: '24px' }}>
            About <span style={{ background: 'linear-gradient(135deg, #2563eb, #4f46e5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>ZOE-ONE</span>
          </h1>
          <p style={{ fontSize: '20px', color: '#4b5563', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6' }}>
            Leading provider of injection molding and 3D printing solutions since 2022
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section style={{ padding: '80px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '48px', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1f2937', marginBottom: '24px' }}>Our Story</h2>
              <p style={{ color: '#6b7280', lineHeight: '1.8', marginBottom: '20px', fontSize: '16px' }}>
                Founded in 2022, Zoe-one has grown to become a trusted partner for businesses seeking high-quality injection molding and 3D printing services. 
                With state-of-the-art facilities in India, we serve clients across automotive, medical, aerospace, and consumer electronics industries.
              </p>
              <p style={{ color: '#6b7280', lineHeight: '1.8', fontSize: '16px' }}>
                Our commitment to precision, quality, and innovation has made us the preferred choice for companies looking to bring their products from concept to reality.
              </p>
            </div>
            <div style={{ background: 'linear-gradient(135deg, #2563eb, #4f46e5)', borderRadius: '24px', padding: '48px', textAlign: 'center', color: 'white' }}>
              <i className="fas fa-chart-line" style={{ fontSize: '48px', marginBottom: '24px' }}></i>
              <h3 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '16px'}}>4+ Years of Excellence</h3>
              <p style={{ fontSize: '16px', opacity: 0.9 }}>Trusted by 500+ clients worldwide</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section style={{ padding: '80px 24px', background: '#f8fafc' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '32px' }}>
            <div style={{ background: 'white', padding: '40px', borderRadius: '20px', textAlign: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
              <div style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #2563eb, #4f46e5)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                <i className="fas fa-bullseye" style={{ fontSize: '32px', color: 'white' }}></i>
              </div>
              <h3 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '16px', color: '#1f2937' }}>Our Mission</h3>
              <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                To deliver exceptional manufacturing solutions through innovation, precision, and unwavering commitment to quality.
              </p>
            </div>
            <div style={{ background: 'white', padding: '40px', borderRadius: '20px', textAlign: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
              <div style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #2563eb, #4f46e5)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                <i className="fas fa-eye" style={{ fontSize: '32px', color: 'white' }}></i>
              </div>
              <h3 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '16px', color: '#1f2937' }}>Our Vision</h3>
              <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                To be the global leader in advanced manufacturing, empowering businesses to innovate and grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section style={{ padding: '80px 24px', background: '#ffffff' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>Why Choose Us</h2>
            <div style={{ width: '80px', height: '4px', background: 'linear-gradient(90deg, #2563eb, #4f46e5)', margin: '0 auto' }}></div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            {[
              { icon: "medal", title: "Quality Assured", desc: "ISO 9001 certified processes" },
              { icon: "clock", title: "Fast Turnaround", desc: "Rapid prototyping and production" },
              { icon: "handshake", title: "Expert Support", desc: "Dedicated engineering team" },
              { icon: "globe", title: "Global Reach", desc: "Serving clients worldwide" }
            ].map((item, idx) => (
              <div key={idx} style={{ textAlign: 'center', padding: '24px' }}>
                <i className={`fas fa-${item.icon}`} style={{ fontSize: '48px', color: '#2563eb', marginBottom: '16px' }}></i>
                <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: '#1f2937' }}>{item.title}</h3>
                <p style={{ color: '#6b7280' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutUs