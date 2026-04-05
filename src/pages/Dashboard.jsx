import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (user.role === 'admin') {
      fetchAdminData();
    } else {
      fetchStudentData();
    }
  }, [user]);

  const fetchStudentData = async () => {
    try {
      const dashboardData = await api.dashboard.student();
      setData(dashboardData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAdminData = async () => {
    try {
      const dashboardData = await api.dashboard.admin();
      setData(dashboardData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Header user={user} />
        <div className="dashboard">
          <div className="container">
            <div className="loading"><div className="spinner"></div></div>
          </div>
        </div>
      </>
    );
  }

  if (user.role === 'admin') {
    return (
      <>
        <Header user={user} />
        <div className="dashboard">
          <div className="container">
            <h1>Admin Dashboard</h1>
            
            <div className="stats-grid">
              <div className="card stat-card">
                <div className="stat-number">{data?.totalUsers || 0}</div>
                <div className="stat-label">Total Users</div>
              </div>
              <div className="card stat-card">
                <div className="stat-number">{data?.totalGroups || 0}</div>
                <div className="stat-label">Total Groups</div>
              </div>
            </div>
            
            <h2>Most Active Courses</h2>
            <div className="groups-grid">
              {(data?.topCourses || []).map((course, idx) => (
                <div key={idx} className="card">
                  <h3>{course.name}</h3>
                  <p>{course.count} groups</p>
                </div>
              ))}
            </div>
            
            <h2 style={{ marginTop: '32px' }}>Recent Groups</h2>
            <div className="groups-grid">
              {(data?.recentGroups || []).map((group) => (
                <Link to={`/groups/${group._id}`} key={group._id} className="card group-card">
                  <h3>{group.name}</h3>
                  <p>{group.courseName}</p>
                  <p>{group.members?.length || 0} members</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header user={user} />
      
      <div className="dashboard">
        <div className="container">
          <h1>Welcome, {user.name}</h1>
          
          <h2>My Groups</h2>
          {(!data?.myGroups || data.myGroups.length === 0) ? (
            <div className="card empty-state">
              <h3>No groups yet</h3>
              <p>Join or create a study group to get started!</p>
              <Link to="/groups" className="btn btn-primary">Browse Groups</Link>
            </div>
          ) : (
            <div className="groups-grid">
              {data.myGroups.map((group) => (
                <Link to={`/groups/${group._id}`} key={group._id} className="card group-card">
                  <h3>{group.name}</h3>
                  <p>{group.courseName}</p>
                  <p>{group.members?.length || 0} members</p>
                </Link>
              ))}
            </div>
          )}
          
          <h2 style={{ marginTop: '32px' }}>Upcoming Sessions</h2>
          {(!data?.upcomingSessions || data.upcomingSessions.length === 0) ? (
            <div className="card empty-state">
              <h3>No upcoming sessions</h3>
              <p>Your groups haven't scheduled any sessions yet.</p>
            </div>
          ) : (
            <div className="groups-grid">
              {data.upcomingSessions.map((session) => (
                <Link to={`/groups/${session.groupId._id}`} key={session._id} className="card group-card">
                  <h3>{session.groupId?.name || 'Upcoming session'}</h3>
                  <p className="session-date">{new Date(session.date).toLocaleDateString()}</p>
                  <p>{session.location}</p>
                </Link>
              ))}
            </div>
          )}
          
          <h2 style={{ marginTop: '32px' }}>Recent Groups</h2>
          {(!data?.recentGroups || data.recentGroups.length === 0) ? (
            <div className="card empty-state">
              <h3>No groups available</h3>
            </div>
          ) : (
            <div className="groups-grid">
              {data.recentGroups.map((group) => (
                <Link to={`/groups/${group._id}`} key={group._id} className="card group-card">
                  <h3>{group.name}</h3>
                  <p>{group.courseName}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}