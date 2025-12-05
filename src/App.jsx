import React, { useState, useEffect } from 'react';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [auditionModalOpen, setAuditionModalOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (auditionModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [auditionModalOpen]);

  const handleAuditionSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your audition application! We will contact you shortly with confirmation and additional details.');
    setAuditionModalOpen(false);
    e.target.reset();
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you within 24 hours.');
    e.target.reset();
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const navHeight = 80;
      const targetPosition = element.offsetTop - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
      setActiveDropdown(null);
    }
  };

  const toggleDropdown = (dropdown) => {
    if (window.innerWidth <= 968) {
      setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
    }
  };

  return (
    <div className="jacpulse-app">
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#hero" className="nav-logo-link" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>
            {!logoError ? (
              <img 
                src="/images/jac-logo.png" 
                alt="JAC Logo" 
                className="nav-logo-img"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="nav-logo-text" style={{ fontWeight: 300 }}>JAC</span>
            )}
            <span className="nav-logo-text">Pulse</span>
          </a>
          <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            ☰
          </button>
          <ul className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
            <li className={`dropdown ${activeDropdown === 'jac' ? 'active' : ''}`}>
              <a href="#jac" onClick={(e) => { e.preventDefault(); toggleDropdown('jac'); }}>JAC ▾</a>
              <div className="dropdown-content">
                <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About</a>
                <a href="#programs" onClick={(e) => { e.preventDefault(); scrollToSection('programs'); }}>Pre-Professional</a>
                <a href="#jac-kids" onClick={(e) => { e.preventDefault(); scrollToSection('jac-kids'); }}>JAC Kids</a>
                <a href="#schedule" onClick={(e) => { e.preventDefault(); scrollToSection('schedule'); }}>Class Schedule</a>
                <a href="#faculty" onClick={(e) => { e.preventDefault(); scrollToSection('faculty'); }}>Our Team</a>
                <a href="#performances" onClick={(e) => { e.preventDefault(); scrollToSection('performances'); }}>Performances</a>
                <a href="#audition" onClick={(e) => { e.preventDefault(); setAuditionModalOpen(true); }}>Audition 2026</a>
              </div>
            </li>
            <li className={`dropdown ${activeDropdown === 'pulse' ? 'active' : ''}`}>
              <a href="#pulse" onClick={(e) => { e.preventDefault(); toggleDropdown('pulse'); }}>Pulse Labs ▾</a>
              <div className="dropdown-content">
                <a href="#pilates" onClick={(e) => { e.preventDefault(); scrollToSection('pilates'); }}>Pilates & Fitness</a>
                <a href="#therapies" onClick={(e) => { e.preventDefault(); scrollToSection('therapies'); }}>Wellness Therapies</a>
                <a href="#nutrition" onClick={(e) => { e.preventDefault(); scrollToSection('nutrition'); }}>Nutrition</a>
                <a href="#physiotherapy" onClick={(e) => { e.preventDefault(); scrollToSection('physiotherapy'); }}>Physiotherapy</a>
              </div>
            </li>
            <li>
              <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="hero">
        <div className="hero-background">
          <img src="/images/jacpulse _ Primary Photos/db22cd_be0880138093458d9f063ea9cc6b833f~mv2.jpg.avif" alt="Dance" className="hero-bg-img" />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content">
          <div className="hero-logo-container">
            {!logoError ? (
              <img 
                src="/images/jac-logo.png" 
                alt="JAC Logo" 
                className="hero-logo-img"
                onError={() => setLogoError(true)}
              />
            ) : (
              <h1 className="hero-logo-text" style={{ fontWeight: 300 }}>JAC</h1>
            )}
            <h1 className="hero-logo-text">Pulse</h1>
          </div>
          <div className="hero-divider"></div>
          <p className="hero-tagline">Dance Training • Wellness • Longevity</p>
          <p className="hero-subtitle">Where artistry meets optimal performance</p>
        </div>
      </section>

      {/* About JAC Section */}
      <section id="about" className="jac-section">
        <div className="section-header">
          <h2 className="section-title">About JAC</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">Excellence in Dance Education at Johannesburg Arts Collective</p>
        </div>
        
        {/* About Photo Feature */}
        <div className="about-photo-feature">
          <div className="about-main-image">
            <img src="/images/jacpulse _ Primary Photos/db22cd_68fc8dfff46144eba2503f25bb9d7d7d~mv2.jpg.avif" alt="JAC Dancers" />
          </div>
          <div className="about-side-images">
            <img src="/images/jacpulse _ Primary Photos/db22cd_b164fe95bcf04b23b3971eb9f1d6506e~mv2.jpg.avif" alt="Dance performance" />
            <img src="/images/jacpulse _ Primary Photos/db22cd_d5ac5f84334e4103b05810aeece0df2b~mv2.jpg.avif" alt="Ballet training" />
          </div>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p>Johannesburg Arts Collective (JAC) stands as a beacon of excellence in contemporary dance training, founded with a vision to nurture exceptional dancers who possess both technical mastery and artistic depth.</p>
            <p>Under the artistic direction of Holly Gruver, JAC has cultivated a unique training methodology that honors classical foundations while embracing contemporary innovation. Our approach develops dancers who are versatile, expressive, and prepared for professional careers in the evolving landscape of dance.</p>
            <p>We believe that great dancers are not simply trained—they are cultivated through mentorship, artistic exploration, and a supportive environment that challenges them to reach their fullest potential.</p>
          </div>
          <div className="about-highlight">
            "Dance is the hidden language of the soul. At JAC, we give our students the tools to speak it fluently."
            <div style={{ marginTop: '1rem', fontSize: '1rem', opacity: 0.8 }}>
              — Holly Gruver, Founder & Artistic Director
            </div>
          </div>
        </div>

        {/* About Gallery Strip */}
        <div className="about-gallery-strip">
          <img src="/images/jacpulse _ Primary Photos/db22cd_0864ca55c9464430a3a9f2e267655c23~mv2.jpg.avif" alt="Dance moment" />
          <img src="/images/jacpulse _ Primary Photos/db22cd_70e5dab484214e0eba722298fe660bda~mv2.jpg.avif" alt="Performance" />
          <img src="/images/jacpulse _ Primary Photos/db22cd_81e910b9cc9b43a9a38213064f420f3c~mv2.jpg.avif" alt="Rehearsal" />
          <img src="/images/jacpulse _ Primary Photos/db22cd_8c5878e452b3456eae9fbf992f27e787~mv2.jpg.avif" alt="Training" />
        </div>
      </section>

      {/* Pre-Professional Programme Section */}
      <section id="programs" className="jac-section">
        <div className="section-header">
          <h2 className="section-title">Pre-Professional Programme</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">An intensive pre-professional dance programme for aspiring artists seeking world-class daily training in Johannesburg</p>
        </div>

        {/* Pre-Professional Photo Gallery */}
        <div className="pre-pro-gallery">
          <div className="gallery-grid">
            <div className="gallery-item gallery-large">
              <img src="/images/PICTURES FOR THE NEW WEBSITE /7L1A4243.jpg.avif" alt="Pre-Professional dancers in rehearsal" />
            </div>
            <div className="gallery-item">
              <img src="/images/PICTURES FOR THE NEW WEBSITE /7L1A4368.jpg.avif" alt="Ballet training" />
            </div>
            <div className="gallery-item">
              <img src="/images/PICTURES FOR THE NEW WEBSITE /7L1A4627.jpg.avif" alt="Contemporary dance" />
            </div>
            <div className="gallery-item gallery-wide">
              <img src="/images/PICTURES FOR THE NEW WEBSITE /1R7A3774.jpg.avif" alt="Dance performance" />
            </div>
            <div className="gallery-item">
              <img src="/images/PICTURES FOR THE NEW WEBSITE /db22cd_0392c1bc58844648afbb3c3ce1e9604b~mv2.jpg.avif" alt="Ballet class" />
            </div>
            <div className="gallery-item">
              <img src="/images/PICTURES FOR THE NEW WEBSITE /db22cd_4a25f20a751c447a9be1133c3ed452b0~mv2.jpg.avif" alt="Pre-professional training" />
            </div>
          </div>
        </div>

        {/* Hero Introduction */}
        <div className="program-hero">
          <h3 className="program-hero-title">Transform Your Passion into Professional Excellence</h3>
          <div className="program-hero-content">
            <p>JAC Training programme represents a unique opportunity for dedicated dancers to immerse themselves in comprehensive daily training at South Africa's premier dance facility. Designed specifically for pre-professional dancers who are serious about pursuing dance as a career, this intensive programme bridges the gap between recreational training and professional company work.</p>
            
            <p>Training takes place <strong>Monday through Friday, 4:00 PM to 7:45 PM</strong>, at the exceptional WGRUVdance.com facilities in Bryanston. Our state-of-the-art studios provide the perfect environment for serious dancers to develop their artistry, technical precision, and physical conditioning under the guidance of internationally experienced instructors.</p>
            
            <p>Led by <strong>Javier Monier Jr.</strong>, Advanced Ballet Teacher for Johannesburg Arts Conservatory alongside distinguished instructors of the conservatory school, our comprehensive curriculum encompasses ballet technique, contemporary dance, music appreciation, dance history, repertoire, dance pedagogy, pas de deux, and body conditioning.</p>
            
            <p className="program-emphasis">This is more than training—it's a transformative journey towards professional artistry. Whether you're preparing for company auditions, conservatory entrance examinations, or simply committed to reaching your highest potential, JAC training provides the rigorous daily structure essential for serious dance development.</p>
          </div>
        </div>

        {/* More Pre-Professional Photos */}
        <div className="pre-pro-photos-row">
          <img src="/images/PICTURES FOR THE NEW WEBSITE /db22cd_7ecfa8bbbb384c57abe051ccbbb3e719~mv2.jpg.avif" alt="Dance instruction" />
          <img src="/images/PICTURES FOR THE NEW WEBSITE /db22cd_98ef5f16accd4d5ab992d62560874c98~mv2.jpg.avif" alt="Ballet practice" />
          <img src="/images/PICTURES FOR THE NEW WEBSITE /Stella teaching crop right side_edited_p.png.avif" alt="Stella teaching" />
        </div>

        {/* Investment Options */}
        <div style={{ marginTop: '4rem' }}>
          <h3 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', textAlign: 'center', marginBottom: '3rem' }}>
            Flexible Investment Options
          </h3>
          <div className="pricing-grid">
            {[
              {
                title: 'Full-Time Students',
                price: 'R4,725',
                period: 'per month',
                features: [
                  'Annual Programme',
                  'Can be split into three payments',
                  'Monday - Friday training',
                  '4:00 PM - 7:45 PM',
                  'Complete curriculum access'
                ],
                registration: 'R850 registration fee (includes physical assessment)',
                highlight: true
              },
              {
                title: 'Part-Time Students',
                price: 'R2,800',
                period: 'per month (approx 12 classes)',
                features: [
                  'Flexible scheduling',
                  'Modern and Ballet options',
                  'Approximately 12 classes monthly',
                  'Access to core training',
                  'Performance opportunities'
                ],
                registration: 'R850 registration fee (includes physical assessment)',
                highlight: false
              },
              {
                title: 'Open Classes',
                price: 'R3,500',
                period: '10 Classes',
                features: [
                  '10 class card (Ballet or Modern)',
                  'R350 per single class',
                  'Drop-in flexibility',
                  'No long-term commitment',
                  'Professional-level training'
                ],
                registration: 'Open Ballet Class times separate from Pre-Professional schedule',
                highlight: false
              }
            ].map((plan, idx) => (
              <div key={idx} className={`pricing-card ${plan.highlight ? 'pricing-featured' : ''}`}>
                {plan.highlight && <div className="pricing-badge">Most Popular</div>}
                <h4 className="pricing-title">{plan.title}</h4>
                <div className="pricing-amount">
                  <span className="pricing-currency">R</span>
                  <span className="pricing-price">{plan.price.replace('R', '')}</span>
                </div>
                <p className="pricing-period">{plan.period}</p>
                <ul className="pricing-features">
                  {plan.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
                <p className="pricing-registration">{plan.registration}</p>
                <button className="btn" onClick={() => window.open('https://www.thejac.co.za/copy-of-programs-classes', '_blank')}>
                  Register Now
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Who Should Apply */}
        <div style={{ marginTop: '6rem' }}>
          <h3 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', textAlign: 'center', marginBottom: '2rem' }}>
            Who Should Apply
          </h3>
          <div className="who-should-apply">
            <div className="apply-intro">
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', marginBottom: '1.5rem', color: 'var(--jac-dark)' }}>
                Ideal Candidates
              </h4>
              <p>The JAC Training programme is designed for dedicated dancers <strong>aged 14-18</strong> who demonstrate serious commitment to pursuing dance professionally. Whether you're preparing for conservatory auditions, seeking to join a professional company, or simply passionate about reaching your highest artistic potential, JAC provides the intensive daily structure essential for pre-professional development.</p>
            </div>

            <div className="apply-requirements">
              <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--pulse-amber)' }}>
                We seek dancers who:
              </h4>
              <div className="requirements-grid">
                {[
                  { icon: '🎯', text: 'Show a strong technical foundation in ballet' },
                  { icon: '🎨', text: 'Demonstrate artistic potential and musicality' },
                  { icon: '💪', text: 'Possess the physical attributes for professional dance' },
                  { icon: '⭐', text: 'Display dedication, discipline, and coachability' },
                  { icon: '📅', text: 'Are committed to daily attendance and intensive training' },
                  { icon: '👨‍👩‍👧', text: 'Have support from families for this significant commitment' }
                ].map((req, idx) => (
                  <div key={idx} className="requirement-item">
                    <span className="requirement-icon">{req.icon}</span>
                    <p>{req.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="apply-note">
              <p>Prior ballet training is essential, though dancers need not be at an advanced level—we value potential, work ethic, and genuine passion alongside current technical ability. If you're willing to work diligently and embrace constructive feedback, JAC can help you bridge the gap to professional standards.</p>
            </div>
          </div>
        </div>

        {/* Curriculum Overview */}
        <div style={{ marginTop: '6rem' }}>
          <h3 className="section-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', textAlign: 'center', marginBottom: '3rem' }}>
            Comprehensive Curriculum
          </h3>
          <div className="curriculum-grid">
            {[
              { name: 'Ballet Technique', description: 'Classical training with advanced pointe work and variations', icon: '🩰' },
              { name: 'Contemporary Dance', description: 'Modern movement and choreographic exploration', icon: '💃' },
              { name: 'Music Appreciation', description: 'Understanding rhythm, musicality, and artistic interpretation', icon: '🎵' },
              { name: 'Dance History', description: 'Cultural context and evolution of dance forms', icon: '📚' },
              { name: 'Repertoire', description: 'Classical and contemporary masterworks', icon: '🎭' },
              { name: 'Dance Pedagogy', description: 'Teaching methodology and educational principles', icon: '👨‍🏫' },
              { name: 'Pas de Deux', description: 'Partner work and classical ballet partnering', icon: '👫' },
              { name: 'Body Conditioning', description: 'Strength, flexibility, and injury prevention', icon: '🏋️' }
            ].map((subject, idx) => (
              <div key={idx} className="curriculum-card">
                <span className="curriculum-icon">{subject.icon}</span>
                <h4 className="curriculum-name">{subject.name}</h4>
                <p className="curriculum-description">{subject.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="cta-section" style={{ marginTop: '6rem' }}>
          <h2 className="cta-title">Ready to Begin Your Journey?</h2>
          <p className="cta-description">2026 Registration Now Open for Pre-Professional Programme</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn" onClick={() => setAuditionModalOpen(true)}>
              Register for Audition
            </button>
            <button className="btn btn-secondary" onClick={() => scrollToSection('contact')}>
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section id="schedule" className="jac-section">
        <div className="section-header">
          <h2 className="section-title">Pre-Professional Classes 2026</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">Johannesburg Arts Conservatory - Educational training in classical forms</p>
        </div>

        {/* Pre-Pro Program Schedule */}
        <div className="schedule-container">
          <h3 className="schedule-heading">Pre-Professional Program (MTWF)</h3>
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Day</th>
                <th>Time</th>
                <th>Class</th>
                <th>Instructor</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Monday & Tuesday</td>
                <td className="class-time">16:00 - 17:00</td>
                <td className="class-name">Body Conditioning</td>
                <td className="class-instructor">Anna, Saili (WGRUV Qualified)</td>
              </tr>
              <tr>
                <td>Monday & Tuesday</td>
                <td className="class-time">17:15 - 18:45</td>
                <td className="class-name">Ballet</td>
                <td className="class-instructor">Stella, Javier, Lex</td>
              </tr>
              <tr>
                <td>Monday</td>
                <td className="class-time">18:45 - 19:45</td>
                <td className="class-name">Contemporary Class</td>
                <td className="class-instructor">Chloe, Holly, Anna, Saili</td>
              </tr>
              <tr>
                <td>Tuesday</td>
                <td className="class-time">18:45 - 19:45</td>
                <td className="class-name">Repertoire</td>
                <td className="class-instructor">Ballet & Contemporary</td>
              </tr>
              <tr>
                <td>Wednesday</td>
                <td className="class-time">16:00 - 17:00</td>
                <td className="class-name">Dance Pedagogy</td>
                <td className="class-instructor">Overview</td>
              </tr>
              <tr>
                <td>Wednesday</td>
                <td className="class-time">17:15 - 18:45</td>
                <td className="class-name">Ballet (Separated)</td>
                <td className="class-instructor">Boys: Javier | Girls: Stella</td>
              </tr>
              <tr>
                <td>Wednesday</td>
                <td className="class-time">18:45 - 19:45</td>
                <td className="class-name">Contemporary</td>
                <td className="class-instructor">Chloe, Holly, Anna, Saili</td>
              </tr>
              <tr>
                <td>Friday</td>
                <td className="class-time">16:00 - 17:00</td>
                <td className="class-name">Music (30 min) / Dance History (30 min)</td>
                <td className="class-instructor">Lex, Tommy Dean, Mandy, Aukse</td>
              </tr>
              <tr>
                <td>Friday</td>
                <td className="class-time">17:15 - 18:45</td>
                <td className="class-name">Ballet</td>
                <td className="class-instructor">Stella, Javier, Lex</td>
              </tr>
              <tr>
                <td>Friday</td>
                <td className="class-time">18:45 - 19:45</td>
                <td className="class-name">PDD (Pas de Deux)</td>
                <td className="class-instructor">Advanced Students</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Pre-Pro Thursday Schedule */}
        <div className="schedule-container" style={{ marginTop: '3rem' }}>
          <h3 className="schedule-heading">Pre-Professional Program (Thursday)</h3>
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Time</th>
                <th>Class</th>
                <th>Instructor</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="class-time">14:00 - 17:30</td>
                <td className="class-name">Ballet Pointe</td>
                <td className="class-instructor">Stella</td>
                <td>Men: 18:30-19:00</td>
              </tr>
              <tr>
                <td className="class-time">17:45 - 18:45</td>
                <td className="class-name">History of Dance</td>
                <td className="class-instructor">TBA</td>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Young JAC Schedule */}
        <div className="schedule-container" style={{ marginTop: '3rem' }}>
          <h3 className="schedule-heading">Young JAC (Level 1, Ages 14-16)</h3>
          <p style={{ marginBottom: '1.5rem', color: 'var(--jac-slate)' }}>Year-round program with comprehensive classical training</p>
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Day</th>
                <th>Time</th>
                <th>Class</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Tuesday & Thursday</td>
                <td className="class-time">14:30</td>
                <td className="class-name">Ballet Class (Compulsory)</td>
                <td>90 min (30 min pointe)</td>
              </tr>
              <tr>
                <td>Monday</td>
                <td className="class-time">TBA</td>
                <td className="class-name">Modern Dance</td>
                <td>60 min</td>
              </tr>
              <tr>
                <td>Wednesday</td>
                <td className="class-time">TBA</td>
                <td className="class-name">Body Conditioning</td>
                <td>45-60 min</td>
              </tr>
              <tr>
                <td>Monthly</td>
                <td className="class-time">TBA</td>
                <td className="class-name">Character Dance</td>
                <td>60 min (1x monthly)</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Class Offerings Overview */}
        <div style={{ marginTop: '4rem', textAlign: 'center' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '2rem', color: 'var(--jac-dark)' }}>
            Core Class Offerings
          </h3>
          <div className="cards-grid" style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <div className="class-offering-card">
              <h4>Body Conditioning</h4>
              <p>Strength and flexibility training led by WGRUV-qualified dancers Anna and Saili</p>
            </div>
            <div className="class-offering-card">
              <h4>Ballet Technique</h4>
              <p>Classical training with Stella, Javier, and Lex - including pointe work and variations</p>
            </div>
            <div className="class-offering-card">
              <h4>Contemporary</h4>
              <p>Modern movement and choreography with Chloe, Holly, Anna, and Saili</p>
            </div>
            <div className="class-offering-card">
              <h4>Repertoire</h4>
              <p>Ballet and contemporary repertoire preparation for performances</p>
            </div>
            <div className="class-offering-card">
              <h4>Music & Theory</h4>
              <p>Musical education and dance history with guest instructors</p>
            </div>
            <div className="class-offering-card">
              <h4>Pedagogy</h4>
              <p>Dance teaching methods and educational overview</p>
            </div>
          </div>
        </div>
      </section>

      {/* JAC Kids Section */}
      <section id="jac-kids" className="jac-kids-section">
        <div className="section-header">
          <h2 className="section-title">JAC Kids</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">Where young dancers discover their passion</p>
        </div>

        <div className="kids-intro">
          <p>Our JAC Kids program nurtures young dancers from their very first steps in the studio. With age-appropriate training that emphasizes creativity, musicality, and proper technique, we build a strong foundation for lifelong dance artistry.</p>
        </div>

        {/* Kids Photo Gallery */}
        <div className="kids-gallery">
          <div className="kids-gallery-grid">
            <div className="kids-photo">
              <img src="/images/thejac.co.za kids _ NEW 2025/IMG_9853.JPG" alt="JAC Kids ballet class" />
            </div>
            <div className="kids-photo">
              <img src="/images/thejac.co.za kids _ NEW 2025/IMG_9856.JPG" alt="Young dancers training" />
            </div>
            <div className="kids-photo">
              <img src="/images/thejac.co.za kids _ NEW 2025/IMG_9861.JPG" alt="Kids dance practice" />
            </div>
            <div className="kids-photo">
              <img src="/images/thejac.co.za kids _ NEW 2025/IMG_9864.JPG" alt="Ballet fundamentals" />
            </div>
            <div className="kids-photo kids-photo-large">
              <img src="/images/thejac.co.za kids _ NEW 2025/IMG_9870.JPG" alt="JAC Kids group" />
            </div>
            <div className="kids-photo">
              <img src="/images/thejac.co.za kids _ NEW 2025/IMG_9873.JPG" alt="Young dancer" />
            </div>
            <div className="kids-photo">
              <img src="/images/thejac.co.za kids _ NEW 2025/IMG_9876.JPG" alt="Kids ballet training" />
            </div>
            <div className="kids-photo">
              <img src="/images/thejac.co.za kids _ NEW 2025/IMG_9881.JPG" alt="Dance class for children" />
            </div>
            <div className="kids-photo">
              <img src="/images/thejac.co.za kids _ NEW 2025/25-11-21 192846 Lauge Sorensen DSC_6410.JPG" alt="Performance" />
            </div>
            <div className="kids-photo">
              <img src="/images/thejac.co.za kids _ NEW 2025/25-11-21 192851 Lauge Sorensen DSC_6460.JPG" alt="Stage performance" />
            </div>
          </div>
        </div>

        <div className="kids-programs">
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', textAlign: 'center', marginBottom: '2rem', color: 'var(--jac-dark)' }}>
            Programs for Every Age
          </h3>
          <div className="kids-programs-grid">
            <div className="kids-program-card">
              <span className="kids-program-icon">🌟</span>
              <h4>Tiny Dancers</h4>
              <p className="kids-age">Ages 3-5</p>
              <p>Introduction to movement, rhythm, and basic ballet positions through creative play and imagination</p>
            </div>
            <div className="kids-program-card">
              <span className="kids-program-icon">🩰</span>
              <h4>Foundation Ballet</h4>
              <p className="kids-age">Ages 6-9</p>
              <p>Building proper technique, terminology, and musicality in a supportive, encouraging environment</p>
            </div>
            <div className="kids-program-card">
              <span className="kids-program-icon">💃</span>
              <h4>Junior Dancers</h4>
              <p className="kids-age">Ages 10-13</p>
              <p>Advancing technical skills with introduction to pointe work, variations, and performance opportunities</p>
            </div>
          </div>
        </div>

        <div className="kids-cta">
          <p>Give your child the gift of dance. Our nurturing instructors create a positive, inspiring environment where every child can shine.</p>
          <button className="btn" onClick={() => scrollToSection('contact')}>Enroll Your Child</button>
        </div>
      </section>

      {/* Faculty Section */}
      <section id="faculty" className="jac-section">
        <div className="section-header">
          <h2 className="section-title">Our Team</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">The passionate team behind Johannesburg Arts Collective</p>
        </div>
        <div className="faculty-grid">
          {[
            {
              image: '/images/jacpulse _ Primary Photos/Holly Gruver.jpg.avif',
              name: 'Holly Gruver',
              title: 'Founder & Artistic Director',
              bio: "Holly brings over 25 years of professional dance and teaching experience to JAC. Her unique methodology combines rigorous classical training with contemporary artistic freedom, developing dancers who are both technically exceptional and expressively authentic."
            },
            {
              image: '/images/jacpulse _ Primary Photos/Lex Gruver.jpg.avif',
              name: 'Lex Gruver',
              title: 'Co-Founder & First Artist',
              bio: "As Co-Founder and First Artist, Lex brings exceptional artistry and technical prowess to JAC. With a deep commitment to mentoring the next generation, Lex helps shape students into versatile, professional-level dancers."
            },
            {
              image: '/images/jacpulse _ Primary Photos/Ruan Galdino.jpg.avif',
              name: 'Ruan Galdino',
              title: 'Marketing & First Artist',
              bio: "Ruan combines his artistic excellence as a First Artist with strategic marketing expertise. His dual role helps elevate JAC's presence while inspiring students through world-class performance and teaching."
            },
            {
              image: '/images/jacpulse _ Primary Photos/Saili Gruver.jpg.avif',
              name: 'Saili Gruver',
              title: 'Marketing & First Artist',
              bio: "Saili brings creativity both on stage and in building JAC's brand. As a First Artist and marketing lead, she connects the artistry of dance with community outreach and student engagement."
            }
          ].map((faculty, idx) => (
            <div key={idx} className="faculty-card">
              <div className="faculty-image-photo">
                <img src={faculty.image} alt={faculty.name} />
              </div>
              <h3 className="faculty-name">{faculty.name}</h3>
              <p className="faculty-title">{faculty.title}</p>
              <p className="faculty-bio">{faculty.bio}</p>
            </div>
          ))}
        </div>

        {/* Guest Artists */}
        <div className="guest-section">
          <h3 className="section-title" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', marginTop: '4rem', marginBottom: '2rem' }}>Guest Master Teachers</h3>
          <p style={{ textAlign: 'center', color: 'var(--jac-slate)', maxWidth: '700px', margin: '0 auto 2rem' }}>
            JAC regularly hosts renowned choreographers and dancers from leading companies worldwide. Our students gain invaluable exposure to diverse artistic perspectives and cutting-edge contemporary techniques.
          </p>
          <div className="guest-teachers-grid">
            <img src="/images/jacpulse _ Primary Photos/Guest Teachers.png.avif" alt="Guest Teachers" className="guest-teachers-banner" />
          </div>
        </div>
      </section>

      {/* Performances Section */}
      <section id="performances" className="jac-section">
        <div className="section-header">
          <h2 className="section-title">Performances</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">WGRUV Dance Company 2026 Season</p>
        </div>

        {/* Performance Gallery */}
        <div className="performance-gallery">
          <div className="perf-photo perf-large">
            <img src="/images/jacpulse _ Primary Photos/db22cd_ebc083c0898744338e9ec02ef5ea401f~mv2.jpg.avif" alt="Dance performance" />
          </div>
          <div className="perf-photo">
            <img src="/images/jacpulse _ Primary Photos/db22cd_f5a1be15383c4474a49f7bba201d4597~mv2.jpg.avif" alt="Stage performance" />
          </div>
          <div className="perf-photo">
            <img src="/images/jacpulse _ Primary Photos/db22cd_f7920fe7db7d410785082ba5e9e36881~mv2.jpg.avif" alt="Dancer" />
          </div>
          <div className="perf-photo">
            <img src="/images/jacpulse _ Primary Photos/db22cd_e76a8e9b8ac24bacba450b19babf0ced~mv2.jpg.avif" alt="Performance moment" />
          </div>
          <div className="perf-photo">
            <img src="/images/jacpulse _ Primary Photos/db22cd_676126a41541485f894a7187f4959ccd~mv2.jpg.avif" alt="Contemporary dance" />
          </div>
        </div>

        <div className="performances-list">
          {[
            {
              date: 'March 15-16, 2026',
              title: 'Spring Repertory Showcase',
              description: 'An evening of contemporary works featuring new choreography by Holly Gruver and guest artists. This showcase highlights the versatility and artistry of our pre-professional dancers.'
            },
            {
              date: 'June 7-8, 2026',
              title: '"Momentum" - World Premiere',
              description: 'WGRUV Dance Company presents an evening-length contemporary ballet exploring themes of transformation and resilience. Original score by renowned composer Marcus Chen.'
            },
            {
              date: 'December 12-14, 2026',
              title: 'Winter Gala Performance',
              description: 'Our annual celebration of dance featuring excerpts from classical ballets, contemporary masterworks, and original choreography by JAC students and faculty.'
            }
          ].map((perf, idx) => (
            <div key={idx} className="performance-item">
              <div className="performance-date">{perf.date}</div>
              <div className="performance-title">{perf.title}</div>
              <p className="performance-description">{perf.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Audition CTA */}
      <section className="jac-section">
        <div className="cta-section">
          <h2 className="cta-title">Join JAC for 2026-2027</h2>
          <p className="cta-description">Auditions now open for all training programs</p>
          <button className="btn" onClick={() => setAuditionModalOpen(true)}>Register for Audition</button>
        </div>
      </section>

      {/* Pulse Labs Section */}
      <section id="pulse" className="pulse-section">
        <div className="section-header">
          <h2 className="section-title">Pulse Labs</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">Wellness & Longevity Center</p>
        </div>
        <p style={{ textAlign: 'center', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', color: 'var(--pulse-light-gold)' }}>
          Pulse Labs represents the next evolution in holistic wellness—a sanctuary where cutting-edge science meets time-honored practices to optimize your body's performance and extend your vitality.
        </p>
      </section>

      {/* Pilates & Fitness Section */}
      <section id="pilates" className="pulse-section">
        <div className="section-header">
          <h2 className="section-title">Pilates & Fitness</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">Strength, flexibility, and mindful movement</p>
        </div>
        <div className="cards-grid">
          {[
            {
              icon: '🏋️',
              title: 'Reformer Pilates',
              description: 'Equipment-based Pilates for deep core strengthening, improved posture, and enhanced body awareness. Private and small group sessions available.',
              features: ['One-on-one sessions', 'Duet training', 'Group classes (max 4)', 'Custom programs']
            },
            {
              icon: '🧘',
              title: 'Mat Pilates',
              description: 'Classical mat work focusing on controlled movements, breathwork, and core stability. Perfect for all fitness levels.',
              features: ['Beginner friendly', 'No equipment needed', 'Group classes', 'Flexibility focus']
            },
            {
              icon: '🤸',
              title: 'Dynamic Stretching',
              description: 'Mobility and flexibility training to improve range of motion, prevent injury, and enhance athletic performance.',
              features: ['Assisted stretching', 'Myofascial release', 'Sports-specific training', 'Injury prevention']
            }
          ].map((program, idx) => (
            <div key={idx} className="card">
              <span className="card-icon">{program.icon}</span>
              <h3 className="card-title">{program.title}</h3>
              <p className="card-description">{program.description}</p>
              <ul className="card-features">
                {program.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Wellness Therapies Section */}
      <section id="therapies" className="pulse-section">
        <div className="section-header">
          <h2 className="section-title">Wellness Therapies</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">Advanced recovery and optimization modalities</p>
        </div>
        <div className="therapy-grid">
          {[
            { icon: '💡', name: 'Red Light Therapy', description: 'Photobiomodulation to enhance cellular energy production, reduce inflammation, improve skin health, and accelerate recovery.' },
            { icon: '📳', name: 'Vibration Plate', description: 'Whole-body vibration training for improved circulation, bone density, muscle activation, and lymphatic drainage.' },
            { icon: '🔥', name: 'Infrared Sauna', description: 'Deep tissue heating for detoxification, cardiovascular conditioning, pain relief, and enhanced recovery.' },
            { icon: '❄️', name: 'Cold Plunge', description: 'Cryotherapy immersion for reduced inflammation, improved circulation, enhanced mood, and metabolic optimization.' },
            { icon: '🌊', name: 'Outdoor Jacuzzi', description: 'Hydrotherapy in our outdoor jacuzzi for muscle relaxation, stress relief, improved sleep quality, and enhanced circulation.' },
            { icon: '🦵', name: 'Compression Boots', description: 'Pneumatic compression therapy for accelerated muscle recovery, reduced soreness, improved lymphatic flow, and enhanced performance.' }
          ].map((therapy, idx) => (
            <div key={idx} className="therapy-card">
              <span className="therapy-icon">{therapy.icon}</span>
              <h3 className="therapy-name">{therapy.name}</h3>
              <p className="therapy-description">{therapy.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Nutrition Section */}
      <section id="nutrition" className="pulse-section">
        <div className="section-header">
          <h2 className="section-title">Nutrition & Advanced Therapies</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">Personalized guidance for optimal health and longevity</p>
        </div>
        <div className="cards-grid">
          {[
            {
              icon: '🥗',
              title: 'Registered Dietician',
              description: 'Work one-on-one with our registered dietician to create personalized nutrition plans tailored to your unique goals and lifestyle.',
              features: ['Comprehensive nutritional assessment', 'Customized meal planning', 'Sports nutrition optimization', 'Medical nutrition therapy']
            },
            {
              icon: '💉',
              title: 'Peptide Therapies',
              description: 'Cutting-edge peptide protocols for enhanced recovery, anti-aging, improved body composition, and optimized performance.',
              features: ['BPC-157 for healing', 'Growth hormone peptides', 'Fat loss protocols', 'Recovery enhancement']
            },
            {
              icon: '🧬',
              title: 'Wellness Consultation',
              description: 'Holistic wellness consultations that integrate nutrition, lifestyle, and advanced therapies for comprehensive health optimization.',
              features: ['Metabolic assessment', 'Supplement guidance', 'Habit coaching', 'Ongoing support']
            }
          ].map((service, idx) => (
            <div key={idx} className="card">
              <span className="card-icon">{service.icon}</span>
              <h3 className="card-title">{service.title}</h3>
              <p className="card-description">{service.description}</p>
              <ul className="card-features">
                {service.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Physiotherapy Section */}
      <section id="physiotherapy" className="pulse-section">
        <div className="section-header">
          <h2 className="section-title">Physiotherapy & Sports Medicine</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">Expert care for injury prevention and rehabilitation</p>
        </div>
        <div className="cards-grid">
          {[
            {
              icon: '⚕️',
              title: 'Physical Therapy',
              description: 'Comprehensive rehabilitation services for injury recovery, pain management, and movement optimization.',
              features: ['Licensed therapists', 'Manual therapy', 'Exercise prescription', 'Return-to-activity planning']
            },
            {
              icon: '🏃',
              title: 'Sports Medicine',
              description: 'Specialized care for athletes addressing sport-specific injuries and performance enhancement.',
              features: ['Injury assessment', 'Performance screening', 'Biomechanical analysis', 'Prevention protocols']
            },
            {
              icon: '🎯',
              title: 'Movement Analysis',
              description: 'Advanced assessment to identify movement patterns, prevent injury, and optimize athletic performance.',
              features: ['3D motion capture', 'Gait analysis', 'Functional screening', 'Corrective strategies']
            }
          ].map((service, idx) => (
            <div key={idx} className="card">
              <span className="card-icon">{service.icon}</span>
              <h3 className="card-title">{service.title}</h3>
              <p className="card-description">{service.description}</p>
              <ul className="card-features">
                {service.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Pulse Labs CTA */}
      <section className="pulse-section">
        <div className="cta-section" style={{ background: 'linear-gradient(135deg, var(--pulse-bronze) 0%, var(--pulse-dark) 100%)' }}>
          <h2 className="cta-title">Begin Your Wellness Journey</h2>
          <p className="cta-description">Schedule your first session at Pulse Labs</p>
          <button className="btn" onClick={() => scrollToSection('contact')}>Book a Session</button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="jac-section">
        <div className="section-header">
          <h2 className="section-title">Get in Touch</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">We'd love to hear from you</p>
        </div>
        <div className="about-content">
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', marginBottom: '1rem' }}>Visit Us</h3>
            <p style={{ color: 'var(--jac-slate)', marginBottom: '2rem' }}>
              <strong>JACPulse Center</strong><br />
              [Address Line 1]<br />
              [City, State ZIP]<br /><br />
              <strong>Phone:</strong> (XXX) XXX-XXXX<br />
              <strong>Email:</strong> info@jacpulse.com
            </p>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', marginBottom: '1rem' }}>Hours</h3>
            <p style={{ color: 'var(--jac-slate)' }}>
              Monday - Friday: 8:00 AM - 8:00 PM<br />
              Saturday: 9:00 AM - 5:00 PM<br />
              Sunday: By Appointment
            </p>
          </div>
          <div>
            <form onSubmit={handleContactSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input type="text" required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" required />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input type="tel" />
              </div>
              <div className="form-group">
                <label>I&apos;m interested in:</label>
                <select>
                  <option>JAC Dance Programs</option>
                  <option>Pulse Labs Wellness</option>
                  <option>Both JAC & Pulse</option>
                  <option>General Inquiry</option>
                </select>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea required></textarea>
              </div>
              <button type="submit" className="btn">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              {!logoError ? (
                <img 
                  src="/images/jac-logo.png" 
                  alt="JAC Logo" 
                  className="footer-logo-img"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <h3 style={{ marginBottom: 0 }}>JAC</h3>
              )}
              <h3>Pulse</h3>
            </div>
            <p>A premier destination for dance training and wellness excellence, where artistry meets optimal performance.</p>
          </div>
          <div className="footer-section">
            <h3>JAC Dance</h3>
            <a href="#programs" onClick={(e) => { e.preventDefault(); scrollToSection('programs'); }}>Pre-Professional</a>
            <a href="#jac-kids" onClick={(e) => { e.preventDefault(); scrollToSection('jac-kids'); }}>JAC Kids</a>
            <a href="#schedule" onClick={(e) => { e.preventDefault(); scrollToSection('schedule'); }}>Class Schedule</a>
            <a href="#faculty" onClick={(e) => { e.preventDefault(); scrollToSection('faculty'); }}>Our Team</a>
            <a href="#performances" onClick={(e) => { e.preventDefault(); scrollToSection('performances'); }}>Performances</a>
            <a href="#audition" onClick={(e) => { e.preventDefault(); setAuditionModalOpen(true); }}>Auditions</a>
          </div>
          <div className="footer-section">
            <h3>Pulse Labs</h3>
            <a href="#pilates" onClick={(e) => { e.preventDefault(); scrollToSection('pilates'); }}>Pilates & Fitness</a>
            <a href="#therapies" onClick={(e) => { e.preventDefault(); scrollToSection('therapies'); }}>Wellness Therapies</a>
            <a href="#nutrition" onClick={(e) => { e.preventDefault(); scrollToSection('nutrition'); }}>Nutrition</a>
            <a href="#physiotherapy" onClick={(e) => { e.preventDefault(); scrollToSection('physiotherapy'); }}>Physiotherapy</a>
          </div>
          <div className="footer-section">
            <h3>Connect</h3>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact Us</a>
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">Newsletter</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 JACPulse. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </footer>

      {/* Audition Modal */}
      {auditionModalOpen && (
        <div className="modal active" onClick={(e) => { if (e.target.className.includes('modal')) setAuditionModalOpen(false); }}>
          <div className="modal-content">
            <button className="modal-close" onClick={() => setAuditionModalOpen(false)}>&times;</button>
            <h2 className="modal-title">2026 Audition Registration</h2>
            <p className="modal-subtitle">Join us for the 2026-2027 season auditions</p>

            <form onSubmit={handleAuditionSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name *</label>
                  <input type="text" required />
                </div>
                <div className="form-group">
                  <label>Last Name *</label>
                  <input type="text" required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Date of Birth *</label>
                  <input type="date" required />
                </div>
                <div className="form-group">
                  <label>Age *</label>
                  <input type="number" required />
                </div>
              </div>

              <div className="form-group">
                <label>Email *</label>
                <input type="email" required />
              </div>

              <div className="form-group">
                <label>Phone *</label>
                <input type="tel" required />
              </div>

              <div className="form-group">
                <label>Program Applying For *</label>
                <select required>
                  <option value="">Select a program</option>
                  <option>Full-Time Conservatory</option>
                  <option>Partial Enrollment</option>
                  <option>Young JAC</option>
                </select>
              </div>

              <div className="form-group">
                <label>Years of Dance Training *</label>
                <input type="number" required />
              </div>

              <div className="form-group">
                <label>Primary Styles (Select all that apply)</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '0.5rem' }}>
                  {['Ballet', 'Contemporary', 'Jazz', 'Modern'].map((style) => (
                    <label key={style} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 400 }}>
                      <input type="checkbox" value={style.toLowerCase()} /> {style}
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>Current Studio/Teacher</label>
                <input type="text" />
              </div>

              <div className="form-group">
                <label>Preferred Audition Date *</label>
                <select required>
                  <option value="">Select a date</option>
                  <option>January 15, 2026</option>
                  <option>January 22, 2026</option>
                  <option>February 5, 2026</option>
                  <option>February 12, 2026</option>
                </select>
              </div>

              <div className="form-group">
                <label>Tell us about your dance goals and why you want to join JAC</label>
                <textarea rows="4" required></textarea>
              </div>

              <div className="form-group">
                <label>Video Link (Optional)</label>
                <input type="url" placeholder="YouTube or Vimeo link to your dance video" />
              </div>

              <button type="submit" className="btn" style={{ width: '100%', marginTop: '1rem' }}>Submit Application</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;

