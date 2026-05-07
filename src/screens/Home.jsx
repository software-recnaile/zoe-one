import React, { useState, useEffect, useRef, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Float, Environment, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { 
  FaChartLine, FaCoins, FaMicroscope, FaCube, FaClock, FaGlobe,
  FaChevronRight, FaBolt, FaShieldAlt, FaAward, FaCheckCircle,
  FaArrowRight, FaStar, FaIndustry, FaTachometerAlt, FaCogs, FaTruck, 
  FaBars, FaTimes, FaCompressAlt, FaSyringe, FaSnowflake, FaEject, 
  FaStopwatch, FaTools, FaLinkedin, FaTwitter, FaFacebook, FaInstagram,
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaLayerGroup, FaTint, FaThermometerHalf, FaRuler
} from 'react-icons/fa';

// 3D Rotating Gear Component
const RotatingGear = ({ position, rotationSpeed = 0.01, color = "#2563eb" }) => {
  const meshRef = useRef();
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += rotationSpeed;
      meshRef.current.rotation.x += rotationSpeed * 0.5;
    }
  });
  return (
    <mesh ref={meshRef} position={position}>
      <cylinderGeometry args={[1.2, 1.2, 0.3, 32]} />
      <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} emissive={color} emissiveIntensity={0.3} />
      {[...Array(8)].map((_, i) => (
        <mesh key={i} position={[Math.sin(i * Math.PI * 2 / 8) * 1.4, Math.cos(i * Math.PI * 2 / 8) * 1.4, 0]}>
          <boxGeometry args={[0.5, 0.8, 0.3]} />
          <meshStandardMaterial color={color} metalness={0.9} />
        </mesh>
      ))}
    </mesh>
  );
};

// 3D Floating Cube with Particles
const FloatingCube = ({ position, color = "#4f46e5" }) => {
  const meshRef = useRef();
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.3;
      meshRef.current.rotation.y = Math.cos(state.clock.getElapsedTime() * 0.3) * 0.3;
    }
  });
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={color} metalness={0.7} roughness={0.3} wireframe={false} emissive={color} emissiveIntensity={0.2} />
      </mesh>
    </Float>
  );
};

// 3D Injection Molding Machine Model
const InjectionMoldingMachine = () => {
  const groupRef = useRef();
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.05;
    }
  });
  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      <mesh position={[0, -0.5, 0]}>
        <boxGeometry args={[3, 0.5, 2]} />
        <meshStandardMaterial color="#475569" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[2.5, 1.2, 1.8]} />
        <meshStandardMaterial color="#3b82f6" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[1.2, 0.6, 0]}>
        <cylinderGeometry args={[0.6, 0.6, 1.5, 16]} />
        <meshStandardMaterial color="#ef4444" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[1.2, 1.2, 0]}>
        <coneGeometry args={[0.5, 0.8, 8]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.5} />
      </mesh>
      <mesh position={[-1, 0.6, 0]}>
        <boxGeometry args={[1.2, 1, 1.5]} />
        <meshStandardMaterial color="#10b981" metalness={0.6} />
      </mesh>
    </group>
  );
};

// 3D Scene Component
const ThreeScene = () => {
  const { camera } = useThree();
  useEffect(() => {
    camera.position.set(5, 3, 8);
    camera.lookAt(0, 0, 0);
  }, [camera]);
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 7]} intensity={1} castShadow />
      <pointLight position={[-5, 3, 4]} intensity={0.8} color="#2563eb" />
      <pointLight position={[5, 2, -3]} intensity={0.6} color="#4f46e5" />
      <RotatingGear position={[-2.5, 1.5, -1]} rotationSpeed={0.008} color="#3b82f6" />
      <RotatingGear position={[2.8, -0.5, -1.2]} rotationSpeed={-0.006} color="#8b5cf6" />
      <FloatingCube position={[0, 1.8, -2]} color="#ec4899" />
      <InjectionMoldingMachine />
      <Sparkles count={200} scale={10} size={0.5} speed={0.5} color="#3b82f6" />
      <Environment preset="city" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </>
  );
};

const Home = () => {
  const [activeTab, setActiveTab] = useState('process');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const observerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-visible');
        }
      });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      observerRef.current.observe(el);
    });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observerRef.current?.disconnect();
    };
  }, []);

  const features = [
    { icon: FaChartLine, title: "High Volume Production", desc: "Produce thousands to millions of identical parts with consistent quality", color: "from-blue-500 to-cyan-500" },
    { icon: FaCoins, title: "Low Per-Unit Cost", desc: "Economical for mass production after initial tooling investment", color: "from-emerald-500 to-teal-500" },
    { icon: FaMicroscope, title: "Repeatable Precision", desc: "Tolerances as tight as ±0.005 inches (±0.127mm) achievable", color: "from-purple-500 to-pink-500" },
    { icon: FaCube, title: "Material Variety", desc: "Hundreds of thermoplastic and thermoset materials available", color: "from-orange-500 to-red-500" },
    { icon: FaClock, title: "Fast Cycle Times", desc: "Typical cycles range from 10-60 seconds depending on part complexity", color: "from-indigo-500 to-blue-500" },
    { icon: FaGlobe, title: "Global Standards", desc: "ISO 9001 certified processes for quality assurance", color: "from-rose-500 to-pink-500" }
  ];

  const processSteps = [
    { step: 1, name: "Clamping", desc: "The two halves of the mold are securely closed by the clamping unit", icon: FaCompressAlt, detail: "500-3000 ton clamping force" },
    { step: 2, name: "Injection", desc: "Molten plastic is injected into the mold cavity under high pressure", icon: FaSyringe, detail: "1000-3000 psi pressure" },
    { step: 3, name: "Cooling", desc: "The plastic cools and solidifies into the shape of the cavity", icon: FaSnowflake, detail: "Cooling time 5-30 seconds" },
    { step: 4, name: "Ejection", desc: "The cooled part is ejected from the mold and the cycle repeats", icon: FaEject, detail: "Ejector pins activate" }
  ];

  const materials = ["ABS", "Polycarbonate", "Nylon", "POM (Acetal)", "PEEK", "TPU/TPE", "Glass-Filled Nylon", "ASA/PMMA", "Polypropylene", "Acrylic"];
  const applications = ["Automotive Parts", "Medical Devices", "Consumer Electronics", "Industrial Housings", "Aerospace Components", "Packaging", "Agricultural Machinery", "Defense Products"];
  const tooling = ["Prototype Tooling", "Bridge Tooling", "Production Tooling", "Multi-cavity Molds", "Hot Runner Systems", "Family Molds", "Insert Molding", "Overmolding"];
  
  const stats = [
    { value: "50+", label: "Injection Molding Machines", suffix: "", icon: FaIndustry },
    { value: "500", label: "Max Clamping Force", suffix: "tons", icon: FaTachometerAlt },
    { value: "±0.005", label: "Dimensional Tolerance", suffix: "in", icon: FaCogs },
    { value: "99.8", label: "Quality Rate", suffix: "%", icon: FaAward }
  ];

  return (
    <div className="app-container" style={{ minHeight: '100vh', background: '#f8fafc', overflowX: 'hidden' }}>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes glow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }
        .animate-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .animate-on-scroll.animate-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
        .card-hover {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .card-hover:hover {
          transform: translateY(-8px) scale(1.02);
        }
        .gradient-border {
          position: relative;
          background: linear-gradient(135deg, rgba(59,130,246,0.05), rgba(139,92,246,0.05));
          border-radius: 1rem;
        }
        .glass-effect {
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(59, 130, 246, 0.2);
        }
        .animate-bounce {
          animation: bounce 2s infinite;
        }
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        /* Professional card shadow */
        .professional-card {
          background: white;
          border-radius: 16px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }
        .professional-card:hover {
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.02);
        }
        @media (max-width: 768px) {
          .nav-links {
            display: none !important;
          }
          .get-quote-btn {
            display: none !important;
          }
          .process-arrow {
            display: none !important;
          }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn {
            display: none !important;
          }
        }
      `}</style>

      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        width: '100%',
        zIndex: 50,
        transition: 'all 0.5s',
        background: scrolled ? 'rgba(255, 255, 255, 0.95)' : 'white',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0, 0, 0, 0.05)' : '1px solid rgba(0, 0, 0, 0.05)',
        padding: scrolled ? '12px 0' : '20px 0',
        boxShadow: scrolled ? '0 1px 3px rgba(0,0,0,0.05)' : 'none'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.2)'
            }}>
              <FaBolt style={{ width: '20px', height: '20px', color: 'white' }} />
            </div>
            <span style={{
              fontWeight: 'bold',
              fontSize: '20px',
              color: '#1e293b'
            }}>MoldCraft</span>
          </div>
          
          <div className="nav-links" style={{ display: 'flex', gap: '32px' }}>
            {["Home", "Services", "Process", "Materials", "Applications", "Tooling", "Contact"].map(item => (
              <a key={item} href="#" style={{ color: '#475569', textDecoration: 'none', fontWeight: '500', position: 'relative', fontSize: '15px' }}>
                {item}
                <span style={{
                  position: 'absolute',
                  bottom: '-4px',
                  left: 0,
                  width: 0,
                  height: '2px',
                  background: 'linear-gradient(90deg, #3b82f6, #4f46e5)',
                  transition: 'width 0.3s'
                }} />
              </a>
            ))}
          </div>
          
          <button className="get-quote-btn" style={{
            background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
            color: 'white',
            padding: '10px 24px',
            borderRadius: '9999px',
            border: 'none',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s',
            fontSize: '14px'
          }}>
            Get Quote
          </button>
          
          <button className="mobile-menu-btn" style={{ color: '#1e293b', background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        <div style={{
          position: 'fixed',
          left: 0,
          right: 0,
          top: '72px',
          background: 'white',
          borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
          transition: 'all 0.5s',
          overflow: 'hidden',
          maxHeight: isMenuOpen ? '400px' : '0',
          padding: isMenuOpen ? '24px 0' : '0',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '0 24px' }}>
            {["Home", "Services", "Process", "Materials", "Applications", "Tooling", "Contact"].map(item => (
              <a key={item} href="#" style={{ color: '#475569', textDecoration: 'none', padding: '8px 0' }}> {item} </a>
            ))}
            <button style={{
              background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
              color: 'white',
              padding: '12px 24px',
              borderRadius: '9999px',
              border: 'none',
              fontWeight: '600'
            }}>Get Quote</button>
          </div>
        </div>
      </nav>

      {/* Hero Section with 3D Canvas */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden', background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 50%, #f8fafc 100%)' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: 0.4 }}>
          <Canvas shadows>
            <Suspense fallback={null}>
              <ThreeScene />
            </Suspense>
          </Canvas>
        </div>
        
        <div style={{ position: 'relative', zIndex: 10, maxWidth: '1280px', margin: '0 auto', padding: '120px 24px' }}>
          <div className="animate-on-scroll">
            <h1 style={{ fontSize: 'clamp(48px, 8vw, 80px)', fontWeight: 'bold', lineHeight: '1.2', marginBottom: '24px', color: '#1e293b' }}>
              Injection Molding{' '}
              <span style={{ background: 'linear-gradient(135deg, #2563eb, #4f46e5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Excellence
              </span>
            </h1>
            <p style={{ fontSize: '20px', color: '#475569', marginBottom: '24px' }}>
              High-Volume Production with <span style={{ color: '#2563eb', fontWeight: '600' }}>Exceptional Precision</span>
            </p>
            <p style={{ color: '#64748b', marginBottom: '32px', maxWidth: '500px', lineHeight: '1.6' }}>
              Our injection molding services deliver high-quality, repeatable plastic parts at scale. 
              With over 50 presses ranging from 50 to 500 tons, we handle projects from prototype tooling 
              to full production runs exceeding 1 million parts.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <button style={{
                background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
                color: 'white',
                padding: '16px 32px',
                borderRadius: '9999px',
                border: 'none',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                Contact Us 
                <FaArrowRight style={{ width: '20px', height: '20px' }} />
              </button>
              <button style={{
                border: '2px solid #2563eb',
                color: '#2563eb',
                padding: '16px 32px',
                borderRadius: '9999px',
                background: 'white',
                fontWeight: '600',
                cursor: 'pointer'
              }}>
                Learn More
              </button>
            </div>
          </div>
          
          <div className="animate-on-scroll" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginTop: '48px' }}>
            {stats.map((stat, idx) => (
              <div key={idx} style={{
                background: 'white',
                borderRadius: '16px',
                padding: '24px',
                transition: 'all 0.3s',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)'
              }}>
                <stat.icon style={{ width: '32px', height: '32px', color: '#3b82f6', marginBottom: '12px' }} />
                <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1e293b' }}>
                  {stat.value}{stat.suffix}
                </div>
                <div style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        
        <div style={{ position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)', animation: 'bounce 2s infinite' }}>
          <div style={{ width: '24px', height: '40px', border: '2px solid #94a3b8', borderRadius: '9999px', display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: '4px', height: '8px', background: '#3b82f6', borderRadius: '9999px', marginTop: '8px' }} />
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section style={{ padding: '48px 24px', background: 'white', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#2563eb' }}>10+</div>
            <div style={{ color: '#64748b', fontSize: '14px' }}>Years Experience</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#2563eb' }}>1M+</div>
            <div style={{ color: '#64748b', fontSize: '14px' }}>Parts Produced</div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section style={{ padding: '96px 24px', background: '#f8fafc' }}>
        <div className="animate-on-scroll" style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 'bold', marginBottom: '16px', color: '#1e293b' }}>
              Why Choose{' '}
              <span style={{ background: 'linear-gradient(135deg, #2563eb, #4f46e5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Injection Molding?
              </span>
            </h2>
            <div style={{ width: '96px', height: '4px', background: 'linear-gradient(90deg, #2563eb, #4f46e5)', margin: '0 auto', borderRadius: '4px' }} />
            <p style={{ color: '#64748b', marginTop: '16px', maxWidth: '600px', margin: '16px auto 0' }}>
              Discover the advantages that make injection molding the premier choice for high-volume manufacturing
            </p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '32px' }}>
            {features.map((feature, idx) => (
              <div 
                key={idx} 
                className="animate-on-scroll professional-card"
                style={{
                  padding: '32px',
                  transition: 'all 0.5s',
                  cursor: 'pointer'
                }}
                onMouseEnter={() => setHoveredCard(idx)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div style={{
                  width: '64px',
                  height: '64px',
                  background: `linear-gradient(135deg, ${idx === 0 ? '#3b82f6' : idx === 1 ? '#10b981' : idx === 2 ? '#8b5cf6' : idx === 3 ? '#f59e0b' : idx === 4 ? '#6366f1' : '#f43f5e'}, ${idx === 0 ? '#06b6d4' : idx === 1 ? '#14b8a6' : idx === 2 ? '#ec4899' : idx === 3 ? '#ef4444' : idx === 4 ? '#3b82f6' : '#ec4899'})`,
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '24px',
                  transition: 'all 0.5s',
                  transform: hoveredCard === idx ? 'scale(1.1) rotate(12deg)' : 'scale(1)'
                }}>
                  <feature.icon style={{ width: '32px', height: '32px', color: 'white' }} />
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '12px', color: '#1e293b' }}>{feature.title}</h3>
                <p style={{ color: '#64748b', lineHeight: '1.6' }}>{feature.desc}</p>
                <div style={{
                  marginTop: '16px',
                  width: hoveredCard === idx ? '48px' : '32px',
                  height: '2px',
                  background: `linear-gradient(90deg, ${idx === 0 ? '#3b82f6' : idx === 1 ? '#10b981' : idx === 2 ? '#8b5cf6' : idx === 3 ? '#f59e0b' : idx === 4 ? '#6366f1' : '#f43f5e'}, transparent)`,
                  transition: 'width 0.5s'
                }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tabs Section with Process, Materials, Applications, Tooling */}
      <section style={{ padding: '96px 24px', background: 'white' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div className="animate-on-scroll" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px', marginBottom: '48px' }}>
            {["process", "materials", "applications", "tooling"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '12px 32px',
                  borderRadius: '9999px',
                  fontWeight: '600',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  background: activeTab === tab ? 'linear-gradient(135deg, #2563eb, #4f46e5)' : '#f1f5f9',
                  color: activeTab === tab ? 'white' : '#475569',
                  transform: activeTab === tab ? 'scale(1.05)' : 'scale(1)'
                }}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="animate-on-scroll">
            {activeTab === 'process' && (
              <div>
                <h3 style={{ fontSize: '32px', fontWeight: 'bold', textAlign: 'center', marginBottom: '48px', color: '#1e293b' }}>The Injection Molding Process</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
                  {processSteps.map((step, idx) => (
                    <div key={idx} className="professional-card" style={{
                      padding: '32px',
                      textAlign: 'center'
                    }}>
                      <div style={{ position: 'relative', width: '96px', height: '96px', margin: '0 auto 16px' }}>
                        <div style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                          borderRadius: '50%',
                          opacity: 0.1
                        }} />
                        <div style={{
                          position: 'relative',
                          width: '96px',
                          height: '96px',
                          background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <span style={{ fontSize: '32px', fontWeight: 'bold', color: 'white' }}>{step.step}</span>
                        </div>
                      </div>
                      <div style={{
                        width: '64px',
                        height: '64px',
                        background: '#e0e7ff',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '-32px auto 16px',
                        position: 'relative',
                        zIndex: 10,
                        border: '4px solid white'
                      }}>
                        <step.icon style={{ width: '32px', height: '32px', color: '#2563eb' }} />
                      </div>
                      <h4 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '8px', color: '#1e293b' }}>{step.name}</h4>
                      <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '12px' }}>{step.desc}</p>
                      <span style={{ fontSize: '12px', color: '#3b82f6', fontWeight: '600' }}>{step.detail}</span>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: '48px', textAlign: 'center' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#f1f5f9', borderRadius: '9999px', padding: '12px 24px' }}>
                    <FaStopwatch style={{ width: '20px', height: '20px', color: '#3b82f6' }} />
                    <span style={{ color: '#1e293b', fontWeight: '500' }}>Cycle Time: 10-60 seconds | High-volume can achieve cycles under 10 seconds</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'materials' && (
              <div>
                <h3 style={{ fontSize: '32px', fontWeight: 'bold', textAlign: 'center', marginBottom: '48px', color: '#1e293b' }}>Materials We Work With</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px' }}>
                  {materials.map((material, idx) => (
                    <div key={idx} className="professional-card" style={{
                      padding: '16px',
                      textAlign: 'center'
                    }}>
                      <FaCube style={{ width: '32px', height: '32px', color: '#3b82f6', margin: '0 auto 8px' }} />
                      <span style={{ fontWeight: '500', color: '#1e293b' }}>{material}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'applications' && (
              <div>
                <h3 style={{ fontSize: '32px', fontWeight: 'bold', textAlign: 'center', marginBottom: '48px', color: '#1e293b' }}>Common Applications</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
                  {applications.map((app, idx) => (
                    <div key={idx} className="professional-card" style={{
                      padding: '16px',
                      textAlign: 'center'
                    }}>
                      <FaTruck style={{ width: '32px', height: '32px', color: '#10b981', margin: '0 auto 8px' }} />
                      <span style={{ fontWeight: '500', color: '#1e293b' }}>{app}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'tooling' && (
              <div>
                <h3 style={{ fontSize: '32px', fontWeight: 'bold', textAlign: 'center', marginBottom: '48px', color: '#1e293b' }}>Tooling Guide</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '16px' }}>
                  {tooling.map((tool, idx) => (
                    <div key={idx} className="professional-card" style={{
                      padding: '16px',
                      textAlign: 'center'
                    }}>
                      <FaTools style={{ width: '32px', height: '32px', color: '#8b5cf6', margin: '0 auto 8px' }} />
                      <span style={{ fontWeight: '500', color: '#1e293b' }}>{tool}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '96px 24px', background: '#f8fafc' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div className="animate-on-scroll" style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 'bold', marginBottom: '16px', color: '#1e293b' }}>
              What Our{' '}
              <span style={{ background: 'linear-gradient(135deg, #2563eb, #4f46e5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Clients Say
              </span>
            </h2>
            <div style={{ width: '96px', height: '4px', background: 'linear-gradient(90deg, #2563eb, #4f46e5)', margin: '0 auto', borderRadius: '4px' }} />
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            {[
              { name: "Sarah Johnson", role: "Product Manager, AutoTech", text: "The precision and consistency of their injection molding service is unmatched. Delivered 500k units ahead of schedule." },
              { name: "Michael Chen", role: "CEO, MedInnovate", text: "ISO certified processes and exceptional quality control. They've been a reliable partner for our medical device components." },
              { name: "David Rodriguez", role: "Engineering Director", text: "From prototype to production, their team provided expert guidance. The tooling quality is outstanding." }
            ].map((testimonial, idx) => (
              <div key={idx} className="animate-on-scroll professional-card" style={{
                padding: '32px'
              }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} style={{ width: '20px', height: '20px', color: '#fbbf24' }} />
                  ))}
                </div>
                <p style={{ color: '#475569', marginBottom: '24px', lineHeight: '1.6' }}>"{testimonial.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <span style={{ color: 'white', fontWeight: 'bold' }}>{testimonial.name[0]}</span>
                  </div>
                  <div>
                    <div style={{ fontWeight: '600', color: '#1e293b' }}>{testimonial.name}</div>
                    <div style={{ fontSize: '14px', color: '#64748b' }}>{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - No buttons */}
      <section style={{ padding: '96px 24px', background: 'white' }}>
        <div style={{
          maxWidth: '1024px',
          margin: '0 auto',
          background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
          borderRadius: '24px',
          padding: '64px 48px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ position: 'relative', zIndex: 10 }}>
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 'bold', color: '#1e293b', marginBottom: '16px' }}>Ready to Start Your Project?</h2>
            <p style={{ color: '#475569', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
              Get a free design review and quote within 48 hours. Our engineers will evaluate your part design 
              for manufacturability and recommend the most cost-effective solution.
            </p>
          </div>
        </div>
      </section>

      {/* Footer
      <footer style={{ padding: '48px 24px', background: '#1e293b', borderTop: '1px solid #334155' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', marginBottom: '32px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <FaBolt style={{ width: '24px', height: '24px', color: '#60a5fa' }} />
                <span style={{ fontWeight: 'bold', fontSize: '20px', color: 'white' }}>MoldCraft</span>
              </div>
              <p style={{ color: '#94a3b8', fontSize: '14px' }}>Precision injection molding solutions for industries worldwide.</p>
            </div>
            <div>
              <h4 style={{ color: 'white', fontWeight: '600', marginBottom: '16px' }}>Quick Links</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {["About Us", "Services", "Process", "Materials", "Applications", "Tooling", "Contact"].map(link => (
                  <a key={link} href="#" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '14px' }}>{link}</a>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{ color: 'white', fontWeight: '600', marginBottom: '16px' }}>Resources</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {["Blog", "Case Studies", "White Papers", "FAQ", "Support"].map(link => (
                  <a key={link} href="#" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '14px' }}>{link}</a>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{ color: 'white', fontWeight: '600', marginBottom: '16px' }}>Connect</h4>
              <div style={{ display: 'flex', gap: '16px' }}>
                <a href="#" style={{
                  width: '40px',
                  height: '40px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <FaLinkedin style={{ width: '20px', height: '20px', color: '#94a3b8' }} />
                </a>
                <a href="#" style={{
                  width: '40px',
                  height: '40px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <FaTwitter style={{ width: '20px', height: '20px', color: '#94a3b8' }} />
                </a>
                <a href="#" style={{
                  width: '40px',
                  height: '40px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <FaFacebook style={{ width: '20px', height: '20px', color: '#94a3b8' }} />
                </a>
                <a href="#" style={{
                  width: '40px',
                  height: '40px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <FaInstagram style={{ width: '20px', height: '20px', color: '#94a3b8' }} />
                </a>
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'center', color: '#64748b', fontSize: '14px', paddingTop: '32px', borderTop: '1px solid #334155' }}>
            &copy; 2024 MoldCraft. All rights reserved.
          </div>
        </div>
      </footer> */}
    </div>
  );
};

export default Home;