import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';

export default function GroupDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [group, setGroup] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newPost, setNewPost] = useState('');
  const [joined, setJoined] = useState(false);
  const [showSessionForm, setShowSessionForm] = useState(false);
  const [sessionData, setSessionData] = useState({ date: '', time: '', location: '', description: '' });

  useEffect(() => {
    fetchGroup();
  }, [id, user]);

  const fetchGroup = async () => {
    try {
      const [groupData, sessionsData, postsData] = await Promise.all([
        api.groups.getById(id),
        api.sessions.getByGroup(id),
        api.posts.getByGroup(id),
      ]);
      setGroup(groupData.group);
      setSessions(Array.isArray(sessionsData) ? sessionsData : []);
      setPosts(Array.isArray(postsData) ? postsData : []);
      
      if (user && groupData.group.members) {
        setJoined(groupData.group.members.some(m => m._id?.toString() === user._id?.toString()));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleJoin = async () => {
    try {
      await api.groups.join(id);
      setJoined(true);
      fetchGroup();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleLeave = async () => {
    try {
      await api.groups.leave(id);
      setJoined(false);
      fetchGroup();
    } catch (err) {
      alert(err.message);
    }
  };

  const handlePost = async (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;
    
    try {
      await api.posts.create(id, { content: newPost });
      setNewPost('');
      fetchGroup();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleCreateSession = async (e) => {
    e.preventDefault();
    try {
      await api.sessions.create(id, sessionData);
      setShowSessionForm(false);
      setSessionData({ date: '', time: '', location: '', description: '' });
      fetchGroup();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleRemoveMember = async (memberId) => {
    if (!window.confirm('Remove this member from the group?')) return;
    try {
      await api.groups.removeMember(id, memberId);
      fetchGroup();
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) {
    return (
      <>
        <Header user={user} />
        <div className="group-detail">
          <div className="container">
            <div className="loading"><div className="spinner"></div></div>
          </div>
        </div>
      </>
    );
  }

  if (!group) {
    return (
      <>
        <Header user={user} />
        <div className="group-detail">
          <div className="container">
            <div className="empty-state">
              <h3>Group not found</h3>
              <Link to="/groups" className="btn btn-primary">Back to Groups</Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  const isLeader = user && group.leader && group.leader._id?.toString() === user._id?.toString();

  return (
    <>
      <Header user={user} />
      
      <div className="group-detail">
        <div className="container">
          <Link to="/groups" className="btn btn-ghost">&larr; Back to Groups</Link>
          
          <div className="group-detail-grid" style={{ marginTop: '24px' }}>
            <div>
              <div className="card group-info-card">
                <h1>{group.name}</h1>
                <p style={{ color: '#666', marginBottom: '16px' }}>{group.courseCode} - {group.courseName}</p>
                <p>{group.description}</p>
              </div>
              
              <div className="card group-info-card">
                <h3>Upcoming Sessions</h3>
                {isLeader && (
                  <>
                    {!showSessionForm ? (
                      <button onClick={() => setShowSessionForm(true)} className="btn btn-primary btn-sm" style={{ marginBottom: '16px' }}>
                        + Schedule Session
                      </button>
                    ) : (
                      <form onSubmit={handleCreateSession} className="card" style={{ marginBottom: '16px', background: '#f5f0e8' }}>
                        <div className="form-group">
                          <label className="form-label">Date</label>
                          <input type="date" className="form-input" value={sessionData.date} onChange={(e) => setSessionData({...sessionData, date: e.target.value})} required />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Time</label>
                          <input type="time" className="form-input" value={sessionData.time} onChange={(e) => setSessionData({...sessionData, time: e.target.value})} required />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Location</label>
                          <input type="text" className="form-input" placeholder="Room 201 or Zoom link" value={sessionData.location} onChange={(e) => setSessionData({...sessionData, location: e.target.value})} required />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Description</label>
                          <input type="text" className="form-input" placeholder="What to cover" value={sessionData.description} onChange={(e) => setSessionData({...sessionData, description: e.target.value})} required />
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button type="submit" className="btn btn-primary btn-sm">Create</button>
                          <button type="button" onClick={() => setShowSessionForm(false)} className="btn btn-ghost btn-sm">Cancel</button>
                        </div>
                      </form>
                    )}
                  </>
                )}
                {sessions.length === 0 ? (
                  <p style={{ color: '#666' }}>No sessions scheduled yet.</p>
                ) : (
                  <ul className="sessions-list">
                    {sessions.map((session) => (
                      <li key={session._id} className="session-item">
                        <div className="session-date">{new Date(session.date).toLocaleDateString()}</div>
                        <div className="session-time">Time: {session.time}</div>
                        <div className="session-location">Location: {session.location}</div>
                        <p style={{ marginTop: '8px' }}>{session.description}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              
              <div className="card posts-section">
                <h3>Group Posts</h3>
                {joined ? (
                  <form onSubmit={handlePost} className="post-form">
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Write a post..."
                      value={newPost}
                      onChange={(e) => setNewPost(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary">Post</button>
                  </form>
                ) : null}
                
                {posts.length === 0 ? (
                  <p style={{ color: '#666' }}>No posts yet.</p>
                ) : (
                  <ul className="posts-list">
                    {posts.map((post) => (
                      <li key={post._id} className="post-item">
                        <div className="post-author">{post.author?.name || 'Unknown'}</div>
                        <div className="post-content">{post.content}</div>
                        <div className="post-time">{new Date(post.createdAt).toLocaleString()}</div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
            
            <div>
              <div className="card group-info-card">
                <h3>Group Details</h3>
                <div className="group-info-row">
                  <span>Course</span>
                  <span>{group.courseName}</span>
                </div>
                <div className="group-info-row">
                  <span>Faculty</span>
                  <span>{group.faculty}</span>
                </div>
                <div className="group-info-row">
                  <span>Location</span>
                  <span>{group.meetingLocation}</span>
                </div>
                <div className="group-info-row">
                  <span>Leader</span>
                  <span>{group.leader?.name}</span>
                </div>
                <div className="group-info-row">
                  <span>Members</span>
                  <span>{group.members?.length || 0}</span>
                </div>
                
                {user && !isLeader && !joined && (
                  <button onClick={handleJoin} className="btn btn-primary btn-block" style={{ marginTop: '16px' }}>
                    Join Group
                  </button>
                )}
                {user && joined && !isLeader && (
                  <button onClick={handleLeave} className="btn btn-danger btn-block" style={{ marginTop: '16px' }}>
                    Leave Group
                  </button>
                )}
              </div>
              
              <div className="card group-info-card">
                <h3>Members</h3>
                <ul className="members-list">
                  {group.members?.map((member, idx) => (
                    <li key={idx} className="member-item">
                      <div className="member-avatar">
                        {member.name?.charAt(0).toUpperCase()}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div className="member-name">{member.name}</div>
                        <div className="member-role">{member.program}</div>
                      </div>
                      {isLeader && member._id?.toString() !== group.leader._id?.toString() && (
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => handleRemoveMember(member._id)}
                        >
                          Remove
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}