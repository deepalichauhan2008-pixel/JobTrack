import { useEffect, useState } from 'react';
import './App.css';

const API_BASE = (
  import.meta.env.VITE_API_URL || 'https://jobtrack-backend-63pl.onrender.com'
).replace(/\/+$/, '');
const API_URL = `${API_BASE}/api/jobs`;

const INITIAL_FORM = {
  company: '',
  position: '',
  status: 'Applied',
  location: 'Remote',
  salary: '',
  notes: '',
};

function App() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch jobs from backend
  const fetchJobs = async (searchTerm = search, status = filterStatus) => {
    try {
      setLoading(true);
      setError('');
      const params = new URLSearchParams();
      if (searchTerm.trim()) params.append('search', searchTerm.trim());
      if (status && status !== 'All') params.append('status', status);

      const url = params.toString() ? `${API_URL}?${params.toString()}` : API_URL;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to load jobs');
      const data = await res.json();
      setJobs(data);
    } catch (err) {
      setError('Backend se connect nahi ho pa raha. Check karo ki server port 5000 par chal raha hai.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [search, filterStatus]);

  // Handle form input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or Update job
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.company.trim() || !form.position.trim()) {
      setError('Company aur Position bharna zaroori hai.');
      return;
    }

    try {
      setError('');
      const method = editingId ? 'PUT' : 'POST';
      const url = editingId ? `${API_URL}/${editingId}` : API_URL;

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Save failed');
      }

      setForm(INITIAL_FORM);
      setEditingId(null);
      fetchJobs();
    } catch (err) {
      setError(err.message);
    }
  };

  // Start editing a job
  const handleEdit = (job) => {
    setEditingId(job._id);
    setForm({
      company: job.company || '',
      position: job.position || '',
      status: job.status || 'Applied',
      location: job.location || '',
      salary: job.salary || '',
      notes: job.notes || '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Delete a job
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Kya tum is job application ko delete karna chahte ho?');
    if (!confirmDelete) return;

    try {
      setError('');
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      fetchJobs();
    } catch (err) {
      setError('Job delete nahi ho payi.');
    }
  };

  // Stats counts
  const totalJobs = jobs.length;
  const appliedCount = jobs.filter((j) => j.status === 'Applied').length;
  const interviewCount = jobs.filter((j) => j.status === 'Interview').length;
  const offerCount = jobs.filter((j) => j.status === 'Offer').length;

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>JobTrack</h1>
          <p>Apni saari job applications ek jagah track karo</p>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-num">{totalJobs}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-card applied">
          <span className="stat-num">{appliedCount}</span>
          <span className="stat-label">Applied</span>
        </div>
        <div className="stat-card interview">
          <span className="stat-num">{interviewCount}</span>
          <span className="stat-label">Interview</span>
        </div>
        <div className="stat-card offer">
          <span className="stat-num">{offerCount}</span>
          <span className="stat-label">Offers</span>
        </div>
      </div>

      {error && <div className="error-box">{error}</div>}

      {/* Add / Edit Form */}
      <form className="job-form" onSubmit={handleSubmit}>
        <h2>{editingId ? 'Edit Job Application' : 'Add New Job Application'}</h2>
        <div className="form-grid">
          <input
            type="text"
            name="company"
            placeholder="Company Name (e.g., Google) *"
            value={form.company}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="position"
            placeholder="Position (e.g., Software Developer) *"
            value={form.position}
            onChange={handleChange}
            required
          />
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>
          <input
            type="text"
            name="location"
            placeholder="Location (e.g., Remote / Bengaluru)"
            value={form.location}
            onChange={handleChange}
          />
          <input
            type="text"
            name="salary"
            placeholder="Salary / CTC (e.g., 12 LPA)"
            value={form.salary}
            onChange={handleChange}
          />
          <input
            type="text"
            name="notes"
            placeholder="Notes (optional)"
            value={form.notes}
            onChange={handleChange}
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {editingId ? 'Update Job' : '+ Add Job'}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setEditingId(null);
                setForm(INITIAL_FORM);
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Search & Filter */}
      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search company, position, or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Job List */}
      <div className="jobs-list">
        {loading ? (
          <p className="empty-msg">Loading jobs...</p>
        ) : jobs.length === 0 ? (
          <p className="empty-msg">Abhi koi job application nahi hai. Upar form se pehli job add karo!</p>
        ) : (
          jobs.map((job) => (
            <div className="job-card" key={job._id}>
              <div className="job-info">
                <div className="job-title-row">
                  <h3>{job.position}</h3>
                  <span className={`badge ${job.status.toLowerCase()}`}>
                    {job.status}
                  </span>
                </div>
                <p className="company">{job.company} • {job.location || 'Remote'}</p>
                {job.salary && <p className="meta">Salary: {job.salary}</p>}
                {job.notes && <p className="meta">Notes: {job.notes}</p>}
              </div>
              <div className="job-actions">
                <button className="btn-edit" onClick={() => handleEdit(job)}>
                  Edit
                </button>
                <button className="btn-delete" onClick={() => handleDelete(job._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
