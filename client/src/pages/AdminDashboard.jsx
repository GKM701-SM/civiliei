import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, Edit2, Trash2, Check, X, Eye, 
  Megaphone, Calendar, Image, Award, Users, FileText, 
  TrendingUp, Download, LogOut 
} from 'lucide-react';
import '../styles/Admin.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('applications');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  // Database lists
  const [applications, setApplications] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [events, setEvents] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [awards, setAwards] = useState([]);
  const [panelMembers, setPanelMembers] = useState([]);

  // Loading States
  const [loading, setLoading] = useState(true);

  // Modal Open/Close & Form States
  const [selectedApplication, setSelectedApplication] = useState(null);
  
  // Announcements Forms
  const [announcementModal, setAnnouncementModal] = useState({ isOpen: false, editId: null });
  const [annForm, setAnnForm] = useState({ title: '', content: '', isImportant: false });

  // Events Forms
  const [eventModal, setEventModal] = useState({ isOpen: false });
  const [eventForm, setEventForm] = useState({ title: '', description: '', date: '', location: '' });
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
        const verifyRes = await fetch('http://localhost:5000/api/auth/verify', {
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
      const headers = { 'Authorization': `Bearer ${token}` };
      
      const appRes = await fetch('http://localhost:5000/api/join', { headers });
      const apps = await appRes.json();
      setApplications(apps);

      const annRes = await fetch('http://localhost:5000/api/announcements');
      const anns = await annRes.json();
      setAnnouncements(anns);

      const evRes = await fetch('http://localhost:5000/api/events');
      const evs = await evRes.json();
      setEvents(evs);

      const galRes = await fetch('http://localhost:5000/api/gallery');
      const gals = await galRes.json();
      setGallery(gals);

      const awRes = await fetch('http://localhost:5000/api/awards');
      const aws = await awRes.json();
      setAwards(aws);

      const panRes = await fetch('http://localhost:5000/api/panel');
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

  /* STUDENT APPLICATIONS ACTIONS */
  const handleAppStatus = async (id, status) => {
    try {
      const res = await fetch(`http://localhost:5000/api/join/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        setApplications(prev => prev.map(app => app._id === id ? { ...app, status } : app));
        if (selectedApplication && selectedApplication._id === id) {
          setSelectedApplication(prev => ({ ...prev, status }));
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteApplication = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student registration record?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/join/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setApplications(prev => prev.filter(app => app._id !== id));
        setSelectedApplication(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  /* ANNOUNCEMENTS CRUD */
  const handleAnnouncementSubmit = async (e) => {
    e.preventDefault();
    const url = announcementModal.editId 
      ? `http://localhost:5000/api/announcements/${announcementModal.editId}`
      : 'http://localhost:5000/api/announcements';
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
        setAnnForm({ title: '', content: '', isImportant: false });
        setAnnouncementModal({ isOpen: false, editId: null });
        refreshAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEditAnnouncement = (ann) => {
    setAnnForm({ title: ann.title, content: ann.content, isImportant: ann.isImportant });
    setAnnouncementModal({ isOpen: true, editId: ann._id });
  };

  const handleDeleteAnnouncement = async (id) => {
    if (!window.confirm("Delete announcement?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/announcements/${id}`, {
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
    if (eventImageFile) {
      formData.append('image', eventImageFile);
    }

    try {
      const res = await fetch('http://localhost:5000/api/events', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      if (res.ok) {
        setEventForm({ title: '', description: '', location: '', date: '' });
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
      const res = await fetch(`http://localhost:5000/api/events/${id}`, {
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
      const res = await fetch('http://localhost:5000/api/gallery', {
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
      const res = await fetch(`http://localhost:5000/api/gallery/${id}`, {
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
      ? `http://localhost:5000/api/panel/${panelModal.editId}`
      : 'http://localhost:5000/api/panel';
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
      const res = await fetch(`http://localhost:5000/api/panel/${id}`, {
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
      const res = await fetch('http://localhost:5000/api/awards', {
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
      const res = await fetch(`http://localhost:5000/api/awards/${id}`, {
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
          <div className="stat-icon"><FileText size={24} /></div>
          <div className="stat-info">
            <h4>Join Requests</h4>
            <div className="stat-value">{applications.length}</div>
          </div>
        </div>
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
        <button className={`admin-tab-btn ${activeTab === 'applications' ? 'active' : ''}`} onClick={() => setActiveTab('applications')}>
          Student Registrations ({applications.filter(a => a.status === 'Pending').length} Pending)
        </button>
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
            {/* 1. STUDENT REGISTRATIONS PANEL */}
            {activeTab === 'applications' && (
              <div>
                <div className="panel-header-actions">
                  <h3>Membership Applications</h3>
                </div>
                
                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Class & Sec</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>Sub Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {applications.length === 0 ? (
                        <tr>
                          <td colSpan="7" style={{ textAlign: 'center', padding: '30px' }}>No registrations received yet.</td>
                        </tr>
                      ) : (
                        applications.map((app) => (
                          <tr key={app._id}>
                            <td><strong>{app.name}</strong></td>
                            <td>{app.class} ({app.division})</td>
                            <td>{app.email}</td>
                            <td>{app.mobile}</td>
                            <td>{new Date(app.createdAt).toLocaleDateString()}</td>
                            <td>
                              <span className={`badge badge-${app.status.toLowerCase()}`}>
                                {app.status}
                              </span>
                            </td>
                            <td>
                              <div className="action-buttons">
                                <button className="btn-icon" onClick={() => setSelectedApplication(app)} title="View Details">
                                  <Eye size={16} />
                                </button>
                                {app.status === 'Pending' && (
                                  <>
                                    <button className="btn-icon approve" onClick={() => handleAppStatus(app._id, 'Approved')} title="Approve">
                                      <Check size={16} />
                                    </button>
                                    <button className="btn-icon reject" onClick={() => handleAppStatus(app._id, 'Rejected')} title="Reject">
                                      <X size={16} />
                                    </button>
                                  </>
                                )}
                                <button className="btn-icon delete" onClick={() => handleDeleteApplication(app._id)} title="Delete Record">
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

            {/* 2. ANNOUNCEMENTS PANEL */}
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
                        <th>Important</th>
                        <th>Post Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {announcements.length === 0 ? (
                        <tr>
                          <td colSpan="5" style={{ textAlign: 'center', padding: '30px' }}>No announcements. Click Add to create.</td>
                        </tr>
                      ) : (
                        announcements.map((ann) => (
                          <tr key={ann._id}>
                            <td><strong>{ann.title}</strong></td>
                            <td style={{ maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{ann.content}</td>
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

            {/* 3. EVENTS PANEL */}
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
                        <th>Event Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {events.length === 0 ? (
                        <tr>
                          <td colSpan="5" style={{ textAlign: 'center', padding: '30px' }}>No events. Add a new one.</td>
                        </tr>
                      ) : (
                        events.map((ev) => (
                          <tr key={ev._id}>
                            <td>
                              {ev.image ? (
                                <img src={`http://localhost:5000${ev.image}`} alt="" style={{ width: '60px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                              ) : 'None'}
                            </td>
                            <td><strong>{ev.title}</strong></td>
                            <td>{ev.location}</td>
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
                              <img src={`http://localhost:5000${gal.image}`} alt="" style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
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
                                <img src={`http://localhost:5000${aw.image}`} alt="" style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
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
                                <img src={`http://localhost:5000${member.image}`} alt="" style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '50%' }} />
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

      {/* A. APPLICATION DETAILS MODAL */}
      {selectedApplication && (
        <div className="admin-modal animate-fade-in" onClick={() => setSelectedApplication(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Registration Details</h3>
              <button className="modal-close-btn" onClick={() => setSelectedApplication(null)}><X /></button>
            </div>
            
            <div className="detail-grid">
              <div className="detail-item"><span className="detail-label">Name</span><span className="detail-value">{selectedApplication.name}</span></div>
              <div className="detail-item"><span className="detail-label">Father's Name</span><span className="detail-value">{selectedApplication.fathersName}</span></div>
              <div className="detail-item"><span className="detail-label">Class</span><span className="detail-value">{selectedApplication.class}</span></div>
              <div className="detail-item"><span className="detail-label">Division</span><span className="detail-value">{selectedApplication.division}</span></div>
              <div className="detail-item"><span className="detail-label">Year of Study</span><span className="detail-value">{selectedApplication.year}</span></div>
              <div className="detail-item"><span className="detail-label">Gender</span><span className="detail-value">{selectedApplication.gender}</span></div>
              <div className="detail-item"><span className="detail-label">Starting Year</span><span className="detail-value">{selectedApplication.startingYear}</span></div>
              <div className="detail-item"><span className="detail-label">Graduation Year</span><span className="detail-value">{selectedApplication.graduationYear}</span></div>
              <div className="detail-item"><span className="detail-label">DOB</span><span className="detail-value">{new Date(selectedApplication.dob).toLocaleDateString()}</span></div>
              <div className="detail-item"><span className="detail-label">Age</span><span className="detail-value">{selectedApplication.age} years</span></div>
              <div className="detail-item"><span className="detail-label">Mobile</span><span className="detail-value">{selectedApplication.mobile}</span></div>
              <div className="detail-item"><span className="detail-label">Email</span><span className="detail-value">{selectedApplication.email}</span></div>
              <div className="detail-item span-2"><span className="detail-label">Address</span><span className="detail-value">{selectedApplication.address}, PIN {selectedApplication.pin}, {selectedApplication.state}, {selectedApplication.country}</span></div>
              <div className="detail-item"><span className="detail-label">Status</span><span className="detail-value">{selectedApplication.status}</span></div>
            </div>

            <div className="document-previews">
              <div className="doc-box">
                <p>Passport Photo</p>
                <img src={`http://localhost:5000${selectedApplication.photo}`} className="doc-preview-img" alt="Student photo" />
              </div>
              <div className="doc-box">
                <p>Digital Signature</p>
                <img src={`http://localhost:5000${selectedApplication.signature}`} className="doc-preview-img" alt="Signature slip" />
              </div>
            </div>

            <div className="modal-footer">
              {selectedApplication.status === 'Pending' && (
                <>
                  <button className="btn btn-accent" style={{ background: 'var(--color-success)', color: 'white' }} onClick={() => handleAppStatus(selectedApplication._id, 'Approved')}>Approve</button>
                  <button className="btn btn-outline" style={{ color: 'var(--color-error)', borderColor: 'var(--color-error)' }} onClick={() => handleAppStatus(selectedApplication._id, 'Rejected')}>Reject</button>
                </>
              )}
              <button className="btn btn-outline" onClick={() => setSelectedApplication(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* B. ANNOUNCEMENT FORM MODAL */}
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
