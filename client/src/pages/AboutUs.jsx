import React from 'react';
import { Target, Compass, Award, Shield, Users, Activity } from 'lucide-react';
import '../styles/Pages.css';

const AboutUs = () => {
  return (
    <div className="animate-fade-in" style={{ paddingTop: '80px' }}>
      {/* Banner */}
      <section className="page-banner">
        <div className="container">
          <h1>About Us</h1>
          <p>Discover our history, mission, vision, and core values that drive the IE(I) Civil Student Chapter.</p>
        </div>
      </section>

      {/* Intro */}
      <section className="section-padding container">
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 className="section-title">Who We Are</h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginTop: '20px', lineHeight: '1.8' }}>
            The Institution of Engineers (India) is the premier national organization of engineers, established
            in 1920. Our Student Chapter is a localized division aimed specifically at fostering professional technical
            ethics and hands-on competence in our collegiate engineers.
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginTop: '15px', lineHeight: '1.8' }}>
            Through partnerships, skill development training, and regular engineering challenges, we equip students
            with relevant expertise that goes far beyond traditional classroom instruction.
          </p>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section-padding" style={{ background: 'var(--bg-card)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div className="about-mission-vision">
            {/* Vision */}
            <div className="vision-card">
              <div className="icon-wrapper">
                <Compass size={32} />
              </div>
              <h3>Our Vision</h3>
              <p>
                "To be recognized as a Centre of Excellence in Civil Engineering Education, Research and Consultancy, contributing to Sustainable Development and growth of the Nation."
              </p>
            </div>

            {/* Mission */}
            <div className="mission-card">
              <div className="icon-wrapper">
                <Target size={32} />
              </div>
              <h3>Our Mission</h3>
              <p>
                1. ​"To impart high quality education in Civil Engineering, inculcating professional, managerial and leadership skills to meet the changing and challenging needs of the society." <br />
                2. ​"To provide excellent learning inputs, through appropriate pedagogical practices, for successful career and scholarly endeavours." <br />
                3. "To foster social commitment and professional ethics through planned curricular and extracurricular activities, for sustainable development."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding container">
        <h2 className="section-title text-center" style={{ display: 'block' }}>Our Core Pillars</h2>
        <p className="section-subtitle text-center">
          The foundation of all our student chapter operations, collaborations, and projects.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', marginTop: '40px' }}>
          <div className="card" style={{ padding: '30px', textAlign: 'center' }}>
            <div className="icon-wrapper" style={{ marginBottom: '15px' }}>
              <Activity size={28} />
            </div>
            <h4 style={{ fontFamily: 'var(--font-title)', fontSize: '1.25rem', marginBottom: '10px', color: 'var(--primary)' }}>Innovation</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Constantly exploring new methodologies and cutting-edge tech stacks.</p>
          </div>

          <div className="card" style={{ padding: '30px', textAlign: 'center' }}>
            <div className="icon-wrapper" style={{ marginBottom: '15px' }}>
              <Shield size={28} />
            </div>
            <h4 style={{ fontFamily: 'var(--font-title)', fontSize: '1.25rem', marginBottom: '10px', color: 'var(--primary)' }}>Integrity</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Adhering to professional ethics and open-source licensing principles.</p>
          </div>

          <div className="card" style={{ padding: '30px', textAlign: 'center' }}>
            <div className="icon-wrapper" style={{ marginBottom: '15px' }}>
              <Users size={28} />
            </div>
            <h4 style={{ fontFamily: 'var(--font-title)', fontSize: '1.25rem', marginBottom: '10px', color: 'var(--primary)' }}>Collaboration</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Leveraging combined peer skills to solve complex problem statements.</p>
          </div>

          <div className="card" style={{ padding: '30px', textAlign: 'center' }}>
            <div className="icon-wrapper" style={{ marginBottom: '15px' }}>
              <Award size={28} />
            </div>
            <h4 style={{ fontFamily: 'var(--font-title)', fontSize: '1.25rem', marginBottom: '10px', color: 'var(--primary)' }}>Excellence</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Striving for highest quality execution in research publications and competitions.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
