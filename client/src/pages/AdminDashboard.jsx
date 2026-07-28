import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, Edit2, Trash2, X, 
  Megaphone, Calendar, Image, Award, Users, 
  LogOut 
} from 'lucide-react';
import '../styles/Admin.css';
import API_BASE from '../config/api';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('announcements');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  // Database lists
  const [announcements, setAnnouncements] = useState([]);
  const [events, setEvents] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [awards, setAwards] = useState([]);
  const [panelMembers, setPanelMembers] = useState([]);

  // Loading States
  const [loading, setLoading] = useState(true);

  // Announcements Forms
  const [announcementModal, setAnnouncementModal] = useState({ isOpen: false, editId: null });
  const [annForm, setAnnForm] = useState({ title: '', content: '', isImportant: false, registrationLink: '' });

  // Events Forms
  const [eventModal, setEventModal] = useState({ isOpen: false });
  const [eventForm, setEventForm] = useState({ title: '', description: '', date: '', location: '', registrationLink: '' });
  const [eventImageFile, setEventImageFile] = useState(null);

  // Gallery Forms
  const [galleryModal, setGalleryModal] = useState({ isOpen: false });
  const [galleryForm, setGalleryForm] = useState({ title: '', category: 'Workshops' });
  const [galleryImageFile, setGalleryImageFile] = useState(null);

  // Panel Forms
  const [panelModal, setPanelModal] = useState({ isOpen: false, editId: null });
  const [panelForm, setPanelForm] = useState({ name: '', designation: '', order: '0' });
  const [panelImageFile, setPanelImageFile] = useState(null);

  // Awards Forms
  const [awardModal, setAwardModal] = useState({ isOpen: false });
  const [awardForm, setAwardForm] = useState({ title: '', description: '', recipient: '', date: '' });
  const [awardImageFile, setAwardImageFile] = useState(null);

  useEffect(() => {
    // 1. Double check authentication token
    if (!token) {
      navigate('/admin/login');
      return;
    }

    const verifyAndFetch = async () => {
      try {
        const verifyRes = await fetch(`${API_BASE}/api/auth/verify`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (!verifyRes.ok) {
          localStorage.removeItem('token');
          localStorage.removeItem('admin');
          navigate('/admin/login');
          return;
        }

        // 2. Fetch Dashboard Lists
        await refreshAllData();
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    verifyAndFetch();
  }, [token, navigate]);

  const refreshAllData = async () => {
    try {
      const annRes = await fetch(`${API_BASE}/api/announcements`);
      const anns = await annRes.json();
      setAnnouncements(anns);

      const evRes = await fetch(`${API_BASE}/api/events`);
      const evs = await evRes.json();
      setEvents(evs);

      const galRes = await fetch(`${API_BASE}/api/gallery`);
      const gals = await galRes.json();
      setGallery(gals);

      const awRes = await fetch(`${API_BASE}/api/awards`);
      const aws = await awRes.json();
      setAwards(aws);

      const panRes = await fetch(`${API_BASE}/api/panel`);
      const pans = await panRes.json();
      setPanelMembers(pans);
    } catch (err) {
      console.error("Error loading dashboard data:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('admin');
    navigate('/');
  };

  /* ANNOUNCEMENTS CRUD */
  const handleAnnouncementSubmit = async (e) => {
    e.preventDefault();
    const url = announcementModal.editId 
      ? `${API_BASE}/api/announcements/${announcementModal.editId}`
      : `${API_BASE}/api/announcements`;
    const method = announcementModal.editId ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(annForm)
      });

      if (res.ok) {
        setAnnForm({ title: '', content: '', isImportant: false, registrationLink: '' });
        setAnnouncementModal({ isOpen: false, editId: null });
        refreshAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditAnnouncement = (ann) => {
    setAnnForm({ 
      title: ann.title, 
      content: ann.content, 
      isImportant: ann.isImportant,
      registrationLink: ann.registrationLink || ''
    });
    setAnnouncementModal({ isOpen: true, editId: ann._id });
  };

  const handleDeleteAnnouncement = async (id) => {
    if (!window.confirm("Delete announcement?")) return;
    try {
      const res = await fetch(`${API_BASE}/api/announcements/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) refreshAllData();
    } catch (err) {
      console.error(err);
    }
  };

  /* EVENTS CRUD */
  const handleEventSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', eventForm.title);
    formData.append('description', eventForm.description);
    formData.append('location', eventForm.location);
    formData.append('date', eventForm.date);
    if (eventForm.registrationLink) {
      formData.append('registrationLink', eventForm.registrationLink);
    }
    if (eventImageFile) {
      formData.append('image', eventImageFile);
    }

    try {
      const res = await fetch(`${API_BASE}/api/events`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      if (res.ok) {
        setEventForm({ title: '', description: '', location: '', date: '', registrationLink: '' });
        setEventImageFile(null);
        setEventModal({ isOpen: false });
        refreshAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteEvent = async (id) => {
    if (!window.confirm("Delete event?")) return;
    try {
      const res = await fetch(`${API_BASE}/api/events/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) refreshAllData();
    } catch (err) {
      console.error(err);
    }
  };

  /* GALLERY CRUD */
  const handleGallerySubmit = async (e) => {
    e.preventDefault();
    if (!galleryImageFile) {
      alert("Please upload a photo");
      return;
    }
    const formData = new FormData();
    formData.append('title', galleryForm.title);
    formData.append('category', galleryForm.category);
    formData.append('image', galleryImageFile);

    try {
      const res = await fetch(`${API_BASE}/api/gallery`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      if (res.ok) {
        setGalleryForm({ title: '', category: 'Workshops' });
        setGalleryImageFile(null);
        setGalleryModal({ isOpen: false });
        refreshAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteGallery = async (id) => {
    if (!window.confirm("Delete gallery photo?")) return;
    try {
      const res = await fetch(`${API_BASE}/api/gallery/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) refreshAllData();
    } catch (err) {
      console.error(err);
    }
  };

  /* PANEL CRUD */
  const handlePanelSubmit = async (e) => {
    e.preventDefault();
    const url = panelModal.editId 
      ? `${API_BASE}/api/panel/${panelModal.editId}`
      : `${API_BASE}/api/panel`;
    const method = panelModal.editId ? 'PUT' : 'POST';

    const formData = new FormData();
    formData.append('name', panelForm.name);
    formData.append('designation', panelForm.designation);
    formData.append('order', parseInt(panelForm.order));
    if (panelImageFile) {
      formData.append('image', panelImageFile);
    }

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      if (res.ok) {
        setPanelForm({ name: '', designation: '', order: '0' });
        setPanelImageFile(null);
        setPanelModal({ isOpen: false, editId: null });
        refreshAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditPanel = (member) => {
    setPanelForm({ name: member.name, designation: member.designation, order: member.order.toString() });
    setPanelModal({ isOpen: true, editId: member._id });
  };

  const handleDeletePanel = async (id) => {
    if (!window.confirm("Delete panel member?")) return;
    try {
      const res = await fetch(`${API_BASE}/api/panel/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) refreshAllData();
    } catch (err) {
      console.error(err);
    }
  };

  /* AWARDS CRUD */
  const handleAwardSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', awardForm.title);
    formData.append('description', awardForm.description);
    formData.append('recipient', awardForm.recipient);
    if (awardForm.date) formData.append('date', awardForm.date);
    if (awardImageFile) {
      formData.append('image', awardImageFile);
    }

    try {
      const res = await fetch(`${API_BASE}/api/awards`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      if (res.ok) {
        setAwardForm({ title: '', description: '', recipient: '', date: '' });
        setAwardImageFile(null);
        setAwardModal({ isOpen: false });
        refreshAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteAward = async (id) => {
    if (!window.confirm("Delete award?")) return;
    try {
      const res = await fetch(`${API_BASE}/api/awards/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) refreshAllData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="admin-dashboard-container container">
      {/* Dashboard Top bar */}
      <div className="admin-header">
        <div className="admin-title-area">
          <h2>IE(I) Admin Dashboard</h2>
          <p>Logged in as: Administrator</p>
        </div>
        <button onClick={handleLogout} className="btn btn-outline" style={{ color: 'var(--color-error)', borderColor: 'var(--color-error)' }}>
          <LogOut size={16} /> Sign Out
        </button>
      </div>

      {/* Statistics counters */}
      <div className="admin-stats-grid">
        <div className="stat-card">
          <div className="stat-icon"><Megaphone size={24} /></div>
          <div className="stat-info">
            <h4>Announcements</h4>
            <div className="stat-value">{announcements.length}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon"><Calendar size={24} /></div>
          <div className="stat-info">
            <h4>Events Board</h4>
            <div className="stat-value">{events.length}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon"><Users size={24} /></div>
          <div className="stat-info">
            <h4>Panel Count</h4>
            <div className="stat-value">{panelMembers.length}</div>
          </div>
        </div>
      </div>

      {/* Tabs navigation bar */}
      <div className="admin-tabs">
        <button className={`admin-tab-btn ${activeTab === 'announcements' ? 'active' : ''}`} onClick={() => setActiveTab('announcements')}>
          Announcements
        </button>
        <button className={`admin-tab-btn ${activeTab === 'events' ? 'active' : ''}`} onClick={() => setActiveTab('events')}>
          Events
        </button>
        <button className={`admin-tab-btn ${activeTab === 'gallery' ? 'active' : ''}`} onClick={() => setActiveTab('gallery')}>
          Gallery
        </button>
        <button className={`admin-tab-btn ${activeTab === 'awards' ? 'active' : ''}`} onClick={() => setActiveTab('awards')}>
          Awards
        </button>
        <button className={`admin-tab-btn ${activeTab === 'panel' ? 'active' : ''}`} onClick={() => setActiveTab('panel')}>
          Panel Members
        </button>
      </div>

      {/* Tab Panels content */}
      <div className="tab-content">
        {loading ? (
          <p>Loading dashboard panels...</p>
        ) : (
          <>
            {/* 1. ANNOUNCEMENTS PANEL */}
            {activeTab === 'announcements' && (
              <div>
                <div className="panel-header-actions">
                  <h3>Announcements Board</h3>
                  <button className="btn btn-accent" onClick={() => setAnnouncementModal({ isOpen: true, editId: null })}>
                    <Plus size={16} /> Add Announcement
                  </button>
                </div>

                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Content Preview</th>
                        <th>Registration Link</th>
                        <th>Important</th>
                        <th>Post Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {announcements.length === 0 ? (
                        <tr>
                          <td colSpan="6" style={{ textAlign: 'center', padding: '30px' }}>No announcements. Click Add to create.</td>
                        </tr>
                      ) : (
                        announcements.map((ann) => (
                          <tr key={ann._id}>
                            <td><strong>{ann.title}</strong></td>
                            <td style={{ maxWidth: '250px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{ann.content}</td>
                            <td>
                              {ann.registrationLink ? (
                                <a href={ann.registrationLink} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>
                                  Link ↗
                                </a>
                              ) : 'None'}
                            </td>
                            <td>{ann.isImportant ? '✅ Yes' : 'No'}</td>
                            <td>{new Date(ann.date).toLocaleDateString()}</td>
                            <td>
                              <div className="action-buttons">
                                <button className="btn-icon" onClick={() => handleEditAnnouncement(ann)} title="Edit">
                                  <Edit2 size={16} />
                                </button>
                                <button className="btn-icon delete" onClick={() => handleDeleteAnnouncement(ann._id)} title="Delete">
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 2. EVENTS PANEL */}
            {activeTab === 'events' && (
              <div>
                <div className="panel-header-actions">
                  <h3>Events Activities</h3>
                  <button className="btn btn-accent" onClick={() => setEventModal({ isOpen: true })}>
                    <Plus size={16} /> Add Event
                  </button>
                </div>

                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Image</th>
                        <th>Title</th>
                        <th>Location</th>
                        <th>Registration Link</th>
                        <th>Event Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {events.length === 0 ? (
                        <tr>
                          <td colSpan="6" style={{ textAlign: 'center', padding: '30px' }}>No events. Add a new one.</td>
                        </tr>
                      ) : (
                        events.map((ev) => (
                          <tr key={ev._id}>
                            <td>
                              {ev.image ? (
                                <img src={`${API_BASE}${ev.image}`} alt="" style={{ width: '60px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                              ) : 'None'}
                            </td>
                            <td><strong>{ev.title}</strong></td>
                            <td>{ev.location}</td>
                            <td>
                              {ev.registrationLink ? (
                                <a href={ev.registrationLink} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>
                                  Link ↗
                                </a>
                              ) : 'None'}
                            </td>
                            <td>{new Date(ev.date).toLocaleDateString()}</td>
                            <td>
                              <div className="action-buttons">
                                <button className="btn-icon delete" onClick={() => handleDeleteEvent(ev._id)} title="Delete">
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 4. GALLERY PANEL */}
            {activeTab === 'gallery' && (
              <div>
                <div className="panel-header-actions">
                  <h3>Gallery Photos</h3>
                  <button className="btn btn-accent" onClick={() => setGalleryModal({ isOpen: true })}>
                    <Plus size={16} /> Add Gallery Photo
                  </button>
                </div>

                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Photo</th>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gallery.length === 0 ? (
                        <tr>
                          <td colSpan="4" style={{ textAlign: 'center', padding: '30px' }}>No photos. Add a new one.</td>
                        </tr>
                      ) : (
                        gallery.map((gal) => (
                          <tr key={gal._id}>
                            <td>
                              <img src={`${API_BASE}${gal.image}`} alt="" style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                            </td>
                            <td><strong>{gal.title}</strong></td>
                            <td>{gal.category}</td>
                            <td>
                              <div className="action-buttons">
                                <button className="btn-icon delete" onClick={() => handleDeleteGallery(gal._id)} title="Delete">
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 5. AWARDS PANEL */}
            {activeTab === 'awards' && (
              <div>
                <div className="panel-header-actions">
                  <h3>Achievements & Awards</h3>
                  <button className="btn btn-accent" onClick={() => setAwardModal({ isOpen: true })}>
                    <Plus size={16} /> Add Award
                  </button>
                </div>

                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Photo</th>
                        <th>Title</th>
                        <th>Recipient</th>
                        <th>Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {awards.length === 0 ? (
                        <tr>
                          <td colSpan="5" style={{ textAlign: 'center', padding: '30px' }}>No awards. Add a new one.</td>
                        </tr>
                      ) : (
                        awards.map((aw) => (
                          <tr key={aw._id}>
                            <td>
                              {aw.image ? (
                                <img src={`${API_BASE}${aw.image}`} alt="" style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                              ) : 'None'}
                            </td>
                            <td><strong>{aw.title}</strong></td>
                            <td>{aw.recipient}</td>
                            <td>{new Date(aw.date).toLocaleDateString()}</td>
                            <td>
                              <div className="action-buttons">
                                <button className="btn-icon delete" onClick={() => handleDeleteAward(aw._id)} title="Delete">
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 6. PANEL MEMBERS PANEL */}
            {activeTab === 'panel' && (
              <div>
                <div className="panel-header-actions">
                  <h3>Executive Panel Members</h3>
                  <button className="btn btn-accent" onClick={() => setPanelModal({ isOpen: true, editId: null })}>
                    <Plus size={16} /> Add Panel Member
                  </button>
                </div>

                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Photo</th>
                        <th>Name</th>
                        <th>Designation</th>
                        <th>Display Order</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {panelMembers.length === 0 ? (
                        <tr>
                          <td colSpan="5" style={{ textAlign: 'center', padding: '30px' }}>No panel members. Add a new one.</td>
                        </tr>
                      ) : (
                        panelMembers.map((member) => (
                          <tr key={member._id}>
                            <td>
                              {member.image ? (
                                <img src={`${API_BASE}${member.image}`} alt="" style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '50%' }} />
                              ) : 'None'}
                            </td>
                            <td><strong>{member.name}</strong></td>
                            <td>{member.designation}</td>
                            <td>{member.order}</td>
                            <td>
                              <div className="action-buttons">
                                <button className="btn-icon" onClick={() => handleEditPanel(member)} title="Edit Member">
                                  <Edit2 size={16} />
                                </button>
                                <button className="btn-icon delete" onClick={() => handleDeletePanel(member._id)} title="Delete">
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* A. ANNOUNCEMENT FORM MODAL */}
      {announcementModal.isOpen && (
        <div className="admin-modal animate-fade-in" onClick={() => setAnnouncementModal({ isOpen: false, editId: null })}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{announcementModal.editId ? 'Edit Announcement' : 'Add Announcement'}</h3>
              <button className="modal-close-btn" onClick={() => setAnnouncementModal({ isOpen: false, editId: null })}><X /></button>
            </div>
            
            <form onSubmit={handleAnnouncementSubmit} className="login-form">
              <div className="form-group">
                <label>Title *</label>
                <input 
                  type="text" 
                  value={annForm.title} 
                  onChange={(e) => setAnnForm({...annForm, title: e.target.value})} 
                  required 
                  placeholder="Enter notice header"
                />
              </div>
              <div className="form-group">
                <label>Notice Content *</label>
                <textarea 
                  value={annForm.content} 
                  onChange={(e) => setAnnForm({...annForm, content: e.target.value})} 
                  required 
                  rows="4" 
                  placeholder="Enter main notice content message details"
                ></textarea>
              </div>
              <div className="form-group">
                <label>Registration / External Link (Optional)</label>
                <input 
                  type="url" 
                  value={annForm.registrationLink} 
                  onChange={(e) => setAnnForm({...annForm, registrationLink: e.target.value})} 
                  placeholder="https://example.com/registration"
                />
              </div>
              <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
                <input 
                  type="checkbox" 
                  id="isImportant"
                  checked={annForm.isImportant} 
                  onChange={(e) => setAnnForm({...annForm, isImportant: e.target.checked})} 
                  style={{ width: 'auto', cursor: 'pointer' }}
                />
                <label htmlFor="isImportant" style={{ cursor: 'pointer' }}>Mark as Important (pins to notice board top)</label>
              </div>
              
              <div className="modal-footer" style={{ marginTop: '15px' }}>
                <button type="submit" className="btn btn-primary">Save Notice</button>
                <button type="button" className="btn btn-outline" onClick={() => setAnnouncementModal({ isOpen: false, editId: null })}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* C. EVENT FORM MODAL */}
      {eventModal.isOpen && (
        <div className="admin-modal animate-fade-in" onClick={() => setEventModal({ isOpen: false })}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add Event</h3>
              <button className="modal-close-btn" onClick={() => setEventModal({ isOpen: false })}><X /></button>
            </div>
            
            <form onSubmit={handleEventSubmit} className="login-form">
              <div className="form-group">
                <label>Event Title *</label>
                <input 
                  type="text" 
                  value={eventForm.title} 
                  onChange={(e) => setEventForm({...eventForm, title: e.target.value})} 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Description *</label>
                <textarea 
                  value={eventForm.description} 
                  onChange={(e) => setEventForm({...eventForm, description: e.target.value})} 
                  required 
                  rows="3"
                ></textarea>
              </div>
              <div className="form-group">
                <label>Location *</label>
                <input 
                  type="text" 
                  value={eventForm.location} 
                  onChange={(e) => setEventForm({...eventForm, location: e.target.value})} 
                  required 
                  placeholder="e.g. Seminar Hall, CAD Lab"
                />
              </div>
              <div className="form-group">
                <label>Registration Link (Optional)</label>
                <input 
                  type="url" 
                  value={eventForm.registrationLink} 
                  onChange={(e) => setEventForm({...eventForm, registrationLink: e.target.value})} 
                  placeholder="https://example.com/event-registration"
                />
              </div>
              <div className="form-group">
                <label>Event Date *</label>
                <input 
                  type="datetime-local" 
                  value={eventForm.date} 
                  onChange={(e) => setEventForm({...eventForm, date: e.target.value})} 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Event Image Banner *</label>
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={(e) => setEventImageFile(e.target.files[0])} 
                  required 
                />
              </div>

              <div className="modal-footer" style={{ marginTop: '15px' }}>
                <button type="submit" className="btn btn-primary">Publish Event</button>
                <button type="button" className="btn btn-outline" onClick={() => setEventModal({ isOpen: false })}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* D. GALLERY FORM MODAL */}
      {galleryModal.isOpen && (
        <div className="admin-modal animate-fade-in" onClick={() => setGalleryModal({ isOpen: false })}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Upload Gallery Photo</h3>
              <button className="modal-close-btn" onClick={() => setGalleryModal({ isOpen: false })}><X /></button>
            </div>
            
            <form onSubmit={handleGallerySubmit} className="login-form">
              <div className="form-group">
                <label>Title *</label>
                <input 
                  type="text" 
                  value={galleryForm.title} 
                  onChange={(e) => setGalleryForm({...galleryForm, title: e.target.value})} 
                  required 
                  placeholder="e.g. Aeromodelling group"
                />
              </div>
              <div className="form-group">
                <label>Category *</label>
                <select 
                  value={galleryForm.category} 
                  onChange={(e) => setGalleryForm({...galleryForm, category: e.target.value})}
                >
                  <option value="Workshops">Workshops</option>
                  <option value="Seminars">Seminars</option>
                  <option value="Competitions">Competitions</option>
                  <option value="General">General Activities</option>
                </select>
              </div>
              <div className="form-group">
                <label>Select Photo *</label>
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={(e) => setGalleryImageFile(e.target.files[0])} 
                  required 
                />
              </div>

              <div className="modal-footer" style={{ marginTop: '15px' }}>
                <button type="submit" className="btn btn-primary">Upload Photo</button>
                <button type="button" className="btn btn-outline" onClick={() => setGalleryModal({ isOpen: false })}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* E. PANEL FORM MODAL */}
      {panelModal.isOpen && (
        <div className="admin-modal animate-fade-in" onClick={() => setPanelModal({ isOpen: false, editId: null })}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{panelModal.editId ? 'Edit Panel Member' : 'Add Panel Member'}</h3>
              <button className="modal-close-btn" onClick={() => setPanelModal({ isOpen: false, editId: null })}><X /></button>
            </div>
            
            <form onSubmit={handlePanelSubmit} className="login-form">
              <div className="form-group">
                <label>Full Name *</label>
                <input 
                  type="text" 
                  value={panelForm.name} 
                  onChange={(e) => setPanelForm({...panelForm, name: e.target.value})} 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Designation *</label>
                <input 
                  type="text" 
                  value={panelForm.designation} 
                  onChange={(e) => setPanelForm({...panelForm, designation: e.target.value})} 
                  required 
                  placeholder="e.g. Faculty Advisor, President"
                />
              </div>
              <div className="form-group">
                <label>Display Order *</label>
                <input 
                  type="number" 
                  value={panelForm.order} 
                  onChange={(e) => setPanelForm({...panelForm, order: e.target.value})} 
                  required 
                  placeholder="e.g. 1 for top, 2 for second"
                />
              </div>
              <div className="form-group">
                <label>Photo {panelModal.editId ? '(Optional replacement)' : '*'}</label>
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={(e) => setPanelImageFile(e.target.files[0])} 
                  required={!panelModal.editId} 
                />
              </div>

              <div className="modal-footer" style={{ marginTop: '15px' }}>
                <button type="submit" className="btn btn-primary">Save Member</button>
                <button type="button" className="btn btn-outline" onClick={() => setPanelModal({ isOpen: false, editId: null })}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* F. AWARD FORM MODAL */}
      {awardModal.isOpen && (
        <div className="admin-modal animate-fade-in" onClick={() => setAwardModal({ isOpen: false })}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add Award</h3>
              <button className="modal-close-btn" onClick={() => setAwardModal({ isOpen: false })}><X /></button>
            </div>
            
            <form onSubmit={handleAwardSubmit} className="login-form">
              <div className="form-group">
                <label>Award Title *</label>
                <input 
                  type="text" 
                  value={awardForm.title} 
                  onChange={(e) => setAwardForm({...awardForm, title: e.target.value})} 
                  required 
                />
              </div>
              <div className="form-group">
                <label>Won By / Recipient *</label>
                <input 
                  type="text" 
                  value={awardForm.recipient} 
                  onChange={(e) => setAwardForm({...awardForm, recipient: e.target.value})} 
                  required 
                  placeholder="e.g. Chapter Core Team, Rohan Gupta"
                />
              </div>
              <div className="form-group">
                <label>Date Won *</label>
                <input 
                  type="date" 
                  value={awardForm.date} 
                  onChange={(e) => setAwardForm({...awardForm, date: e.target.value})} 
                />
              </div>
              <div className="form-group">
                <label>Description *</label>
                <textarea 
                  value={awardForm.description} 
                  onChange={(e) => setAwardForm({...awardForm, description: e.target.value})} 
                  required 
                  rows="3"
                ></textarea>
              </div>
              <div className="form-group">
                <label>Award Trophy Photo (Optional)</label>
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={(e) => setAwardImageFile(e.target.files[0])} 
                />
              </div>

              <div className="modal-footer" style={{ marginTop: '15px' }}>
                <button type="submit" className="btn btn-primary">Publish Award</button>
                <button type="button" className="btn btn-outline" onClick={() => setAwardModal({ isOpen: false })}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
