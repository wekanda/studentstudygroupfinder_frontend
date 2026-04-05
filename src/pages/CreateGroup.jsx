import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';

export default function CreateGroup() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    courseName: '',
    courseCode: '',
    description: '',
    meetingLocation: '',
    faculty: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { group } = await api.groups.create(formData);
      navigate(`/groups/${group._id}`);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header user={user} />
      
      <div className="create-group-page">
        <div className="container">
          <div className="card create-group-card">
            <h1>Create Study Group</h1>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Group Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-input"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. CS101 Study Squad"
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Course Name</label>
                <input
                  type="text"
                  name="courseName"
                  className="form-input"
                  value={formData.courseName}
                  onChange={handleChange}
                  placeholder="e.g. Introduction to Programming"
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Course Code</label>
                <input
                  type="text"
                  name="courseCode"
                  className="form-input"
                  value={formData.courseCode}
                  onChange={handleChange}
                  placeholder="e.g. CS101"
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Faculty</label>
                <input
                  type="text"
                  name="faculty"
                  className="form-input"
                  value={formData.faculty}
                  onChange={handleChange}
                  placeholder="e.g. Faculty of Computing"
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Meeting Location</label>
                <input
                  type="text"
                  name="meetingLocation"
                  className="form-input"
                  value={formData.meetingLocation}
                  onChange={handleChange}
                  placeholder="e.g. Library Room 201 or Online (Zoom)"
                  required
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  name="description"
                  className="form-input"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="What will your group focus on?"
                  rows="4"
                  required
                />
              </div>
              
              <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                {loading ? 'Creating...' : 'Create Group'}
              </button>
            </form>
            
            <div style={{ marginTop: '16px', textAlign: 'center' }}>
              <Link to="/groups">Cancel</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}