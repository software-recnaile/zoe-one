import React from 'react';
import { FaLinkedin, FaTwitter, FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';

function Footer() {
  return (
    <footer style={{ background: '#1e293b', color: '#cbd5e1', paddingTop: '64px', paddingBottom: '32px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', marginBottom: '48px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ 
                width: '40px', 
                height: '40px', 
                background: 'linear-gradient(135deg, #2563eb, #4f46e5)', 
                borderRadius: '12px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                padding: '6px'
              }}>
                <img 
                  src="/logo.png" 
                  alt="ZOE-ONE Logo" 
                  style={{
                    width: '1500%',
                    height: '1500%',
                    objectFit: 'contain'
                  }}
                />
              </div>
              <div>
                <span style={{ color: 'white', fontWeight: 'bold', fontSize: '18px' }}>ZOE-ONE</span>
                <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '-4px' }}>Innovative 3D Printing</p>
              </div>
            </div>
            <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#94a3b8' }}>Professional injection molding and 3D printing solutions since 2022.</p>
          </div>
          
          <div>
            <h4 style={{ color: 'white', fontWeight: '600', marginBottom: '16px', fontSize: '18px' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '8px' }}><a href="#" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '14px' }}>Home</a></li>
              <li style={{ marginBottom: '8px' }}><a href="#" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '14px' }}>About</a></li>
              <li style={{ marginBottom: '8px' }}><a href="#" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '14px' }}>Contact</a></li>
              <li style={{ marginBottom: '8px' }}><a href="#" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '14px' }}>Careers</a></li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ color: 'white', fontWeight: '600', marginBottom: '16px', fontSize: '18px' }}>Connect</h4>
            <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
              <a 
                href="#" 
                style={{
                  width: '40px',
                  height: '40px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s',
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#3b82f6'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
              >
                <FaLinkedin style={{ color: '#94a3b8', fontSize: '18px' }} />
              </a>
              <a 
                href="#" 
                style={{
                  width: '40px',
                  height: '40px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s',
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#1da1f2'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
              >
                <FaTwitter style={{ color: '#94a3b8', fontSize: '18px' }} />
              </a>
              <a 
                href="#" 
                style={{
                  width: '40px',
                  height: '40px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s',
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#1877f2'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
              >
                <FaFacebook style={{ color: '#94a3b8', fontSize: '18px' }} />
              </a>
              <a 
                href="#" 
                style={{
                  width: '40px',
                  height: '40px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s',
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#e4405f'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
              >
                <FaInstagram style={{ color: '#94a3b8', fontSize: '18px' }} />
              </a>
              <a 
                href="#" 
                style={{
                  width: '40px',
                  height: '40px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s',
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#ff0000'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'}
              >
                <FaYoutube style={{ color: '#94a3b8', fontSize: '18px' }} />
              </a>
            </div>
            <p style={{ fontSize: '14px', color: '#94a3b8', marginTop: '16px' }}>
              Follow us on social media for updates and news
            </p>
          </div>
          
          <div>
            <h4 style={{ color: 'white', fontWeight: '600', marginBottom: '16px', fontSize: '18px' }}>Contact Us</h4>
            <div style={{ marginBottom: '12px', display: 'flex', gap: '12px', fontSize: '14px' }}>
              <i className="fas fa-phone-alt" style={{ color: '#60a5fa', marginTop: '2px' }}></i>
              <span style={{ color: '#94a3b8' }}>+91 8428020327</span>
            </div>
            <div style={{ marginBottom: '12px', display: 'flex', gap: '12px', fontSize: '14px' }}>
              <i className="fas fa-envelope" style={{ color: '#60a5fa', marginTop: '2px' }}></i>
              <div style={{ color: '#94a3b8' }}>info@zoeoneindustries.com</div>
            </div>
            <div style={{ marginBottom: '12px', display: 'flex', gap: '12px', fontSize: '14px' }}>
              <i className="fas fa-map-marker-alt" style={{ color: '#60a5fa', marginTop: '2px' }}></i>
              <div style={{ color: '#94a3b8' }}>QQ6R+42M, Sipcot Ph. I, Hosur, Tamil Nadu 635126</div>
            </div>
          </div>
        </div>
        
        <div style={{ borderTop: '1px solid #334155', paddingTop: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', textAlign: 'center', fontSize: '14px' }}>
          <p style={{ color: '#94a3b8' }}>© 2022 Zoe-one. All Rights Reserved.</p>
          <div style={{ display: 'flex', gap: '24px' }}>
            <a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Privacy</a>
            <a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Terms</a>
            <a href="#" style={{ color: '#94a3b8', textDecoration: 'none' }}>Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer