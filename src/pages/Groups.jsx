import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';

export default function Groups() {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [courseFilter, setCourseFilter] = useState('');
  const [facultyFilter, setFacultyFilter] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    fetchGroups();
  }, [search, courseFilter, facultyFilter]);

  const fetchGroups = async () => {
    try {
      const params = {};
      if (search) params.search = search;
      if (courseFilter) params.course = courseFilter;
      if (facultyFilter) params.faculty = facultyFilter;
      
      const data = await api.groups.getAll(params);
      setGroups(data.groups || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header user={user} />
      
      <div className="dashboard">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h1>Browse Groups</h1>
            <Link to="/groups/create" className="btn btn-primary">Create Group</Link>
          </div>
          
          <div className="search-filters">
            <input
              type="text"
              className="form-input"
              placeholder="Search groups..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <input
              type="text"
              className="form-input"
              placeholder="Filter by course..."
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
            />
            <input
              type="text"
              className="form-input"
              placeholder="Filter by faculty..."
              value={facultyFilter}
              onChange={(e) => setFacultyFilter(e.target.value)}
            />
          </div>
          
          {loading ? (
            <div className="loading"><div className="spinner"></div></div>
          ) : groups.length === 0 ? (
            <div className="empty-state">
              <h3>No groups found</h3>
              <p>Be the first to create a study group!</p>
              <Link to="/groups/create" className="btn btn-primary">Create Group</Link>
            </div>
          ) : (
            <div className="groups-grid">
              {groups.map((group) => (
                <Link to={`/groups/${group._id}`} key={group._id} className="card group-card">
                  <h3>{group.name}</h3>
                  <div className="group-meta">
                    <span>{group.courseCode}</span>
                    <span>{group.courseName}</span>
                  </div>
                  <p className="group-description">{group.description}</p>
                  <div className="group-meta">
                    <span>&#128101; {group.members?.length || 0} members</span>
                    <span>{group.faculty}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}