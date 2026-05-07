import { useState, useEffect } from 'react'

function Navigation({ setCurrentPage, currentPage }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  const navItems = [
    { id: 'home', name: 'Home', icon: 'fas fa-home' },
    { id: 'about', name: 'About Us', icon: 'fas fa-info-circle' },
    { id: 'contact', name: 'Contact Us', icon: 'fas fa-envelope' },
    { id: 'careers', name: 'Careers', icon: 'fas fa-briefcase' }
  ]

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        zIndex: 1000,
        transition: 'all 0.4s ease-in-out',
        backgroundColor: scrolled ? '#ffffff' : 'rgba(255, 255, 255, 0.95)',
        backdropFilter: scrolled ? 'none' : 'blur(20px)',
        boxShadow: scrolled ? '0 10px 30px rgba(0,0,0,0.1)' : '0 2px 10px rgba(0,0,0,0.05)',
        paddingTop: scrolled ? '12px' : '20px',
        paddingBottom: scrolled ? '12px' : '20px',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.05)' : 'none'
      }}>
        <div style={{ 
          maxWidth: '1400px', 
          margin: '0 auto', 
          padding: '0 40px',
          '@media (max-width: 768px)': {
            padding: '0 20px'
          }
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {/* Logo Section */}
            <div 
              onClick={() => setCurrentPage('home')}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px', 
                cursor: 'pointer',
                transition: 'transform 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <div style={{
                width: '50px',
                height: '50px',
                background: 'linear-gradient(135deg, #2563eb, #4f46e5, #7c3aed)',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 20px rgba(37, 99, 235, 0.3)',
                transition: 'all 0.3s ease',
                padding: '8px'
              }}>
                <img 
                  src="/logo.png" 
                  alt="ZOE-ONE Logo" 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain'
                  }}
                />
              </div>
              <div>
                <span style={{ 
                  fontWeight: 'bold', 
                  fontSize: '22px', 
                  background: 'linear-gradient(135deg, #1f2937, #4b5563)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '-0.5px'
                }}>ZOE-ONE</span>
                <p style={{ fontSize: '11px', color: '#6b7280', marginTop: '-2px', letterSpacing: '0.5px' }}>INNOVATIVE 3D PRINTING</p>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <div style={{ 
              display: 'flex', 
              gap: '8px',
              background: scrolled ? '#f8fafc' : 'transparent',
              padding: '6px',
              borderRadius: '50px',
              boxShadow: scrolled ? 'inset 0 1px 3px rgba(0,0,0,0.05)' : 'none'
            }} className="desktop-nav">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: currentPage === item.id ? '#ffffff' : '#374151',
                    backgroundColor: currentPage === item.id ? 'linear-gradient(135deg, #2563eb, #4f46e5)' : 'transparent',
                    textDecoration: 'none',
                    fontWeight: '600',
                    background: currentPage === item.id ? 'linear-gradient(135deg, #2563eb, #4f46e5)' : 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '15px',
                    padding: '10px 24px',
                    borderRadius: '40px',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  onMouseEnter={(e) => {
                    if (currentPage !== item.id) {
                      e.currentTarget.style.backgroundColor = '#f1f5f9'
                      e.currentTarget.style.transform = 'translateY(-2px)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (currentPage !== item.id) {
                      e.currentTarget.style.backgroundColor = 'transparent'
                      e.currentTarget.style.transform = 'translateY(0)'
                    }
                  }}
                >
                  <i className={item.icon} style={{ fontSize: '14px' }}></i>
                  {item.name}
                  {currentPage === item.id && (
                    <span style={{
                      position: 'absolute',
                      bottom: '-2px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: '30px',
                      height: '3px',
                      background: 'white',
                      borderRadius: '2px'
                    }}></span>
                  )}
                </button>
              ))}
            </div>
            
            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileOpen(!mobileOpen)} 
              style={{ 
                fontSize: '24px', 
                background: 'none', 
                border: 'none', 
                cursor: 'pointer', 
                color: '#374151',
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease',
                backgroundColor: mobileOpen ? '#f1f5f9' : 'transparent'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f1f5f9'}
              onMouseLeave={(e) => {
                if (!mobileOpen) e.currentTarget.style.backgroundColor = 'transparent'
              }}
            >
              <i className={`fas fa-${mobileOpen ? 'times' : 'bars'}`}></i>
            </button>
          </div>
          
          {/* Mobile Navigation Menu */}
          {mobileOpen && (
            <div style={{ 
              marginTop: '20px', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '8px', 
              background: 'white', 
              borderRadius: '20px', 
              padding: '16px', 
              boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
              animation: 'slideDown 0.3s ease-out',
              border: '1px solid rgba(0,0,0,0.05)'
            }}>
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id)
                    setMobileOpen(false)
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    color: currentPage === item.id ? '#2563eb' : '#1f2937',
                    textDecoration: 'none',
                    fontWeight: currentPage === item.id ? '600' : '500',
                    padding: '14px 16px',
                    borderRadius: '14px',
                    background: currentPage === item.id ? 'linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(79, 70, 229, 0.1))' : 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontSize: '16px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (currentPage !== item.id) {
                      e.currentTarget.style.backgroundColor = '#f8fafc'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (currentPage !== item.id) {
                      e.currentTarget.style.backgroundColor = 'transparent'
                    }
                  }}
                >
                  <i className={item.icon} style={{ fontSize: '18px', width: '24px' }}></i>
                  <span style={{ flex: 1 }}>{item.name}</span>
                  {currentPage === item.id && (
                    <i className="fas fa-check-circle" style={{ color: '#2563eb', fontSize: '18px' }}></i>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>
      
      {/* CSS Animations */}
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @media (min-width: 1024px) {
          .desktop-nav {
            display: flex !important;
          }
        }
        
        @media (max-width: 1023px) {
          .desktop-nav {
            display: none !important;
          }
        }
        
        /* Smooth scroll behavior */
        html {
          scroll-behavior: smooth;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #2563eb, #4f46e5);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, #1d4ed8, #4338ca);
        }
      `}</style>
    </>
  )
}

export default Navigation