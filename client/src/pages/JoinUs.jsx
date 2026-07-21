import React, { useState } from 'react';
import { Upload, X, ShieldCheck } from 'lucide-react';
import '../styles/Pages.css';

const JoinUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    class: '',
    division: '',
    year: '1st Year',
    gender: 'Male',
    startingYear: '',
    graduationYear: '',
    fathersName: '',
    dob: '',
    age: '',
    address: '',
    pin: '',
    state: 'Delhi',
    country: 'India',
    mobile: '',
    email: ''
  });

  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [signature, setSignature] = useState(null);
  const [signaturePreview, setSignaturePreview] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: '', message: '' });

  // Handle textual input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'dob') {
      const computedAge = calculateAge(value);
      setFormData(prev => ({
        ...prev,
        dob: value,
        age: computedAge
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  // Calculate age based on Date of Birth
  const calculateAge = (dobString) => {
    if (!dobString) return '';
    const today = new Date();
    const birthDate = new Date(dobString);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age >= 0 ? age : 0;
  };

  // Handle file uploads & set previews
  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      setAlert({ type: 'error', message: 'File is too large! Maximum limit is 5MB.' });
      return;
    }

    // Validate image format
    if (!file.type.match(/^image\//)) {
      setAlert({ type: 'error', message: 'Only image files are allowed.' });
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (type === 'photo') {
        setPhoto(file);
        setPhotoPreview(reader.result);
      } else {
        setSignature(file);
        setSignaturePreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // Remove uploaded file
  const removeFile = (type) => {
    if (type === 'photo') {
      setPhoto(null);
      setPhotoPreview('');
    } else {
      setSignature(null);
      setSignaturePreview('');
    }
  };

  // Form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert({ type: '', message: '' });

    // Validate files are uploaded
    if (!photo || !signature) {
      setAlert({ type: 'error', message: 'Please upload both your passport photo and digital signature.' });
      setLoading(false);
      return;
    }

    // Basic Mobile validation
    if (!/^\d{10}$/.test(formData.mobile)) {
      setAlert({ type: 'error', message: 'Please enter a valid 10-digit mobile number.' });
      setLoading(false);
      return;
    }

    // Pack into FormData
    const data = new FormData();
    Object.keys(formData).forEach(key => {
      data.append(key, formData[key]);
    });
    data.append('photo', photo);
    data.append('signature', signature);

    try {
      const res = await fetch('http://localhost:5000/api/join', {
        method: 'POST',
        body: data
      });

      const result = await res.json();

      if (res.ok) {
        setAlert({ type: 'success', message: 'Application submitted successfully! Our chapter panel will review your registration.' });
        // Reset form
        setFormData({
          name: '',
          class: '',
          division: '',
          year: '1st Year',
          gender: 'Male',
          startingYear: '',
          graduationYear: '',
          fathersName: '',
          dob: '',
          age: '',
          address: '',
          pin: '',
          state: 'Delhi',
          country: 'India',
          mobile: '',
          email: ''
        });
        setPhoto(null);
        setPhotoPreview('');
        setSignature(null);
        setSignaturePreview('');
      } else {
        setAlert({ type: 'error', message: result.msg || 'Failed to submit application.' });
      }
    } catch (err) {
      console.error(err);
      setAlert({ type: 'error', message: 'Connection to server failed. Please try again later.' });
    } finally {
      setLoading(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="animate-fade-in" style={{ paddingTop: '80px' }}>
      {/* Banner */}
      <section className="page-banner">
        <div className="container">
          <h1>Student Registration</h1>
          <p>Complete the application form below to register as a student member of the IE(I) chapter.</p>
        </div>
      </section>

      {/* Form Section */}
      <section className="section-padding container">
        <div className="join-container">
          {alert.message && (
            <div className={`alert alert-${alert.type}`}>
              {alert.type === 'success' ? <ShieldCheck size={20} /> : <X size={20} />}
              <span>{alert.message}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="join-form">
            <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '1.4rem', color: 'var(--primary)', marginBottom: '25px', borderBottom: '2px solid var(--border-color)', paddingBottom: '10px' }}>
              Academic & Personal Details
            </h3>
            
            <div className="join-form-grid">
              {/* Student Name */}
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  required 
                  placeholder="Enter full name" 
                />
              </div>

              {/* Father's Name */}
              <div className="form-group">
                <label htmlFor="fathersName">Father's Name *</label>
                <input 
                  type="text" 
                  id="fathersName" 
                  name="fathersName" 
                  value={formData.fathersName} 
                  onChange={handleChange} 
                  required 
                  placeholder="Enter father's name" 
                />
              </div>

              {/* Class */}
              <div className="form-group">
                <label htmlFor="class">Class/Branch *</label>
                <input 
                  type="text" 
                  id="class" 
                  name="class" 
                  value={formData.class} 
                  onChange={handleChange} 
                  required 
                  placeholder="e.g. B.Tech Computer Science" 
                />
              </div>

              {/* Division (Div) */}
              <div className="form-group">
                <label htmlFor="division">Division/Section *</label>
                <input 
                  type="text" 
                  id="division" 
                  name="division" 
                  value={formData.division} 
                  onChange={handleChange} 
                  required 
                  placeholder="e.g. Div A, Section 2" 
                />
              </div>

              {/* Year */}
              <div className="form-group">
                <label htmlFor="year">Current Year *</label>
                <select id="year" name="year" value={formData.year} onChange={handleChange} required>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
              </div>

              {/* Gender */}
              <div className="form-group">
                <label htmlFor="gender">Gender *</label>
                <select id="gender" name="gender" value={formData.gender} onChange={handleChange} required>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Starting Year */}
              <div className="form-group">
                <label htmlFor="startingYear">Starting Year *</label>
                <input 
                  type="number" 
                  id="startingYear" 
                  name="startingYear" 
                  value={formData.startingYear} 
                  onChange={handleChange} 
                  required 
                  min="2020" 
                  max="2030" 
                  placeholder="e.g. 2024" 
                />
              </div>

              {/* Graduation Year */}
              <div className="form-group">
                <label htmlFor="graduationYear">Graduation Year *</label>
                <input 
                  type="number" 
                  id="graduationYear" 
                  name="graduationYear" 
                  value={formData.graduationYear} 
                  onChange={handleChange} 
                  required 
                  min="2020" 
                  max="2035" 
                  placeholder="e.g. 2028" 
                />
              </div>

              {/* Date of Birth (DOB) */}
              <div className="form-group">
                <label htmlFor="dob">Date of Birth *</label>
                <input 
                  type="date" 
                  id="dob" 
                  name="dob" 
                  value={formData.dob} 
                  onChange={handleChange} 
                  required 
                />
              </div>

              {/* Age (Auto-calculated) */}
              <div className="form-group">
                <label htmlFor="age">Age (Auto-calculated) *</label>
                <input 
                  type="number" 
                  id="age" 
                  name="age" 
                  value={formData.age} 
                  readOnly 
                  required 
                  placeholder="Select Date of Birth first" 
                  style={{ background: 'var(--border-color)', cursor: 'not-allowed' }}
                />
                {formData.age && <span className="age-indicator">Calculated Age: {formData.age} years</span>}
              </div>
            </div>

            <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '1.4rem', color: 'var(--primary)', margin: '40px 0 25px 0', borderBottom: '2px solid var(--border-color)', paddingBottom: '10px' }}>
              Contact & Address Details
            </h3>

            <div className="join-form-grid">
              {/* Email Address */}
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  required 
                  placeholder="e.g. student@college.edu" 
                />
              </div>

              {/* Mobile Number */}
              <div className="form-group">
                <label htmlFor="mobile">Mobile Number *</label>
                <input 
                  type="tel" 
                  id="mobile" 
                  name="mobile" 
                  value={formData.mobile} 
                  onChange={handleChange} 
                  required 
                  maxLength="10" 
                  placeholder="Enter 10-digit mobile" 
                />
              </div>

              {/* Full Address */}
              <div className="form-group full-width">
                <label htmlFor="address">Residential Address *</label>
                <textarea 
                  id="address" 
                  name="address" 
                  value={formData.address} 
                  onChange={handleChange} 
                  required 
                  rows="3" 
                  placeholder="Enter flat/house, street, locality details" 
                ></textarea>
              </div>

              {/* PIN Code */}
              <div className="form-group">
                <label htmlFor="pin">PIN Code *</label>
                <input 
                  type="text" 
                  id="pin" 
                  name="pin" 
                  value={formData.pin} 
                  onChange={handleChange} 
                  required 
                  placeholder="Enter 6-digit PIN" 
                />
              </div>

              {/* State */}
              <div className="form-group">
                <label htmlFor="state">State *</label>
                <input 
                  type="text" 
                  id="state" 
                  name="state" 
                  value={formData.state} 
                  onChange={handleChange} 
                  required 
                  placeholder="e.g. Delhi, Maharashtra" 
                />
              </div>

              {/* Country */}
              <div className="form-group">
                <label htmlFor="country">Country *</label>
                <input 
                  type="text" 
                  id="country" 
                  name="country" 
                  value={formData.country} 
                  onChange={handleChange} 
                  required 
                  placeholder="e.g. India" 
                />
              </div>
            </div>

            <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '1.4rem', color: 'var(--primary)', margin: '40px 0 25px 0', borderBottom: '2px solid var(--border-color)', paddingBottom: '10px' }}>
              Required Uploads
            </h3>

            <div className="join-form-grid">
              {/* Passport Photo */}
              <div className="form-group">
                <label>Passport Photo (Image Format) *</label>
                {!photoPreview ? (
                  <label className="file-upload-box">
                    <Upload size={32} />
                    <span>Click to upload photo</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>JPG, JPEG, PNG or WEBP (Max 5MB)</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={(e) => handleFileChange(e, 'photo')} 
                      style={{ display: 'none' }} 
                      required 
                    />
                  </label>
                ) : (
                  <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                    <div className="preview-container">
                      <img src={photoPreview} alt="Student Preview" className="preview-img" />
                      <button type="button" className="remove-file-btn" onClick={() => removeFile('photo')}>
                        <X size={12} />
                      </button>
                    </div>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-success)', fontWeight: '600' }}>Photo Loaded</span>
                  </div>
                )}
              </div>

              {/* Digital Signature */}
              <div className="form-group">
                <label>Digital Signature (JPEG/JPG Format) *</label>
                {!signaturePreview ? (
                  <label className="file-upload-box">
                    <Upload size={32} />
                    <span>Click to upload signature</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>JPG or JPEG signature slip (Max 5MB)</span>
                    <input 
                      type="file" 
                      accept="image/jpeg, image/jpg, image/png" 
                      onChange={(e) => handleFileChange(e, 'signature')} 
                      style={{ display: 'none' }} 
                      required 
                    />
                  </label>
                ) : (
                  <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                    <div className="preview-container signature">
                      <img src={signaturePreview} alt="Signature Preview" className="preview-img" />
                      <button type="button" className="remove-file-btn" onClick={() => removeFile('signature')}>
                        <X size={12} />
                      </button>
                    </div>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-success)', fontWeight: '600' }}>Signature Loaded</span>
                  </div>
                )}
              </div>
            </div>

            <div className="form-actions">
              <button 
                type="submit" 
                className="btn btn-primary" 
                disabled={loading} 
                style={{ minWidth: '180px' }}
              >
                {loading ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default JoinUs;
