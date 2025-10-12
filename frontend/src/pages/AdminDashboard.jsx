// frontend/src/pages/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import adminService from '../services/adminService';
import Navbar from '../components/Navbar';

const AdminDashboard = () => {
  const { user, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'

  useEffect(() => {
    if (user && isAdmin()) {
      loadDashboardStats();
    }
  }, [user]);

  const showMessage = (msg, type = 'success') => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => {
      setMessage('');
      setMessageType('');
    }, 5000);
  };

  const loadDashboardStats = async () => {
    try {
      setLoading(true);
      const result = await adminService.getDashboardStats();
      setStats(result.data.data); // Updated to match backend response structure
    } catch (error) {
      showMessage('Failed to load dashboard stats', 'error');
    } finally {
      setLoading(false);
    }
  };

  const loadUsers = async () => {
    try {
      const result = await adminService.getAllUsers();
      setUsers(result.data.data.users || result.data || []); // Handle different response structures
    } catch (error) {
      showMessage('Failed to load users', 'error');
    }
  };

  const loadMaterials = async () => {
    try {
      const result = await adminService.getAllMaterials();
      setMaterials(result.data.data.materials || result.data || []); // Handle different response structures
    } catch (error) {
      showMessage('Failed to load materials', 'error');
    }
  };

  const loadProgressAnalytics = async () => {
    // This function will be called when progress tab is clicked
    console.log('Loading progress analytics...');
  };

  const updateUserRole = async (userId, newRole) => {
    try {
      await adminService.updateUser(userId, { role: newRole });
      showMessage('User role updated successfully');
      loadUsers();
    } catch (error) {
      showMessage('Failed to update user role', 'error');
    }
  };

  const toggleUserStatus = async (userId, currentStatus) => {
    try {
      await adminService.updateUser(userId, { isActive: !currentStatus });
      showMessage('User status updated successfully');
      loadUsers();
    } catch (error) {
      showMessage('Failed to update user status', 'error');
    }
  };

  const deleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await adminService.deleteUser(userId);
        showMessage('User deleted successfully');
        loadUsers();
      } catch (error) {
        showMessage(error.response?.data?.message || 'Failed to delete user', 'error');
      }
    }
  };

  const deleteMaterial = async (materialId) => {
    if (window.confirm('Are you sure you want to delete this material?')) {
      try {
        await adminService.deleteMaterial(materialId);
        showMessage('Material deleted successfully');
        loadMaterials();
      } catch (error) {
        showMessage(error.response?.data?.message || 'Failed to delete material', 'error');
      }
    }
  };

  // Redirect if not admin
  if (!user || !isAdmin()) {
    return (
      <div>
   
        <div style={{ padding: '2rem', textAlign: 'center' }}>
          <h2>Access Denied</h2>
          <p>Admin privileges required to access this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div>

      
      <div style={{
        minHeight: '80vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '2rem'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          backgroundColor: 'white',
          borderRadius: '15px',
          overflow: 'hidden',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
        }}>
          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '2rem',
            textAlign: 'center'
          }}>
            <h1 style={{ margin: 0, fontSize: '2.5rem' }}>⚙️ Admin Dashboard</h1>
            <p style={{ margin: '0.5rem 0 0 0', opacity: 0.8 }}>
              Manage users, content, and platform analytics
            </p>
          </div>

          {/* Navigation Tabs - UPDATED WITH PROGRESS TAB */}
          <div style={{
            display: 'flex',
            borderBottom: '1px solid #e0e0e0',
            backgroundColor: '#f8f9fa',
            flexWrap: 'wrap'
          }}>
            {['dashboard', 'users', 'materials', 'progress'].map(tab => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  if (tab === 'users') loadUsers();
                  if (tab === 'materials') loadMaterials();
                  if (tab === 'progress') loadProgressAnalytics();
                }}
                style={{
                  padding: '1rem 2rem',
                  border: 'none',
                  backgroundColor: activeTab === tab ? 'white' : 'transparent',
                  fontWeight: activeTab === tab ? '600' : '400',
                  color: activeTab === tab ? '#667eea' : '#666',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  borderBottom: activeTab === tab ? '3px solid #667eea' : 'none',
                  flex: 1,
                  minWidth: '120px'
                }}
              >
                {tab === 'dashboard' && '📊 Dashboard'}
                {tab === 'users' && '👥 User Management'}
                {tab === 'materials' && '📚 Content Management'}
                {tab === 'progress' && '📈 Progress Analytics'} {/* ✅ NEW TAB */}
              </button>
            ))}
          </div>

          {/* Message */}
          {message && (
            <div style={{
              padding: '1rem',
              margin: '1rem',
              borderRadius: '8px',
              backgroundColor: messageType === 'error' ? '#f8d7da' : '#d4edda',
              color: messageType === 'error' ? '#721c24' : '#155724',
              textAlign: 'center',
              border: `1px solid ${messageType === 'error' ? '#f5c6cb' : '#c3e6cb'}`
            }}>
              {message}
            </div>
          )}

          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <DashboardTab 
              stats={stats} 
              loading={loading} 
              onRefresh={loadDashboardStats}
            />
          )}

          {/* Users Management Tab */}
          {activeTab === 'users' && (
            <UsersTab 
              users={users}
              currentUserId={user._id}
              onUpdateRole={updateUserRole}
              onToggleStatus={toggleUserStatus}
              onDelete={deleteUser}
            />
          )}

          {/* Materials Management Tab */}
          {activeTab === 'materials' && (
            <MaterialsTab 
              materials={materials}
              onDelete={deleteMaterial}
            />
          )}

          {/* ✅ ADDED: Progress Analytics Tab */}
          {activeTab === 'progress' && (
            <ProgressAnalyticsTab />
          )}
        </div>
      </div>
    </div>
  );
};

// Dashboard Tab Component
const DashboardTab = ({ stats, loading, onRefresh }) => {
  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⏳</div>
        <p style={{ fontSize: '1.2rem', color: '#666' }}>Loading dashboard...</p>
      </div>
    );
  }

  if (!stats) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>❌</div>
        <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '1rem' }}>
          Failed to load dashboard data
        </p>
        <button
          onClick={onRefresh}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ color: '#2c3e50', margin: 0 }}>Platform Overview</h2>
        <button
          onClick={onRefresh}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#f8f9fa',
            border: '1px solid #ddd',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          🔄 Refresh
        </button>
      </div>
      
      {/* Main Statistics Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        <StatCard 
          title="Total Users" 
          value={stats.totalUsers || 0} 
          color="#3498db"
          icon="👥"
        />
        <StatCard 
          title="Study Materials" 
          value={stats.totalMaterials || 0} 
          color="#2ecc71"
          icon="📚"
        />
        <StatCard 
          title="Videos" 
          value={stats.totalVideos || 0} 
          color="#e74c3c"
          icon="🎥"
        />
        <StatCard 
          title="User Growth" 
          value={stats.userGrowth || 0} 
          color="#f39c12"
          icon="📈"
        />
      </div>

      {/* Recent Users & Popular Materials */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '2rem',
        marginBottom: '2rem'
      }}>
        {/* Recent Users */}
        <div style={{
          backgroundColor: '#f8f9fa',
          padding: '1.5rem',
          borderRadius: '10px'
        }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>Recent Users</h3>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {stats.recentUsers && stats.recentUsers.map(user => (
              <div key={user._id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem',
                backgroundColor: 'white',
                borderRadius: '8px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
              }}>
                <div>
                  <div style={{ fontWeight: '600', color: '#2c3e50' }}>
                    {user.name}
                  </div>
                  <div style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>
                    {user.email}
                  </div>
                </div>
                <div style={{
                  backgroundColor: user.role === 'admin' ? '#e74c3c' : '#3498db',
                  color: 'white',
                  padding: '0.3rem 0.8rem',
                  borderRadius: '12px',
                  fontSize: '0.8rem'
                }}>
                  {user.field}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Materials */}
        <div style={{
          backgroundColor: '#f8f9fa',
          padding: '1.5rem',
          borderRadius: '10px'
        }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>Popular Materials</h3>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {stats.popularMaterials && stats.popularMaterials.map(material => (
              <div key={material._id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem',
                backgroundColor: 'white',
                borderRadius: '8px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600', color: '#2c3e50' }}>
                    {material.title}
                  </div>
                  <div style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>
                    {material.field} • {material.type}
                  </div>
                </div>
                <div style={{
                  backgroundColor: '#9b59b6',
                  color: 'white',
                  padding: '0.3rem 0.8rem',
                  borderRadius: '12px',
                  fontSize: '0.8rem'
                }}>
                  {material.viewCount || 0} views
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Users Tab Component
const UsersTab = ({ users, currentUserId, onUpdateRole, onToggleStatus, onDelete }) => (
  <div style={{ padding: '2rem' }}>
    <h2 style={{ color: '#2c3e50', marginBottom: '1.5rem' }}>
      User Management ({users.length} users)
    </h2>
    
    {users.length === 0 ? (
      <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>👥</div>
        <p>No users found</p>
      </div>
    ) : (
      <div style={{
        backgroundColor: '#f8f9fa',
        borderRadius: '10px',
        overflow: 'hidden'
      }}>
        {users.map(user => (
          <UserCard 
            key={user._id}
            user={user}
            onUpdateRole={onUpdateRole}
            onToggleStatus={onToggleStatus}
            onDelete={onDelete}
            currentUserId={currentUserId}
          />
        ))}
      </div>
    )}
  </div>
);

// UserCard Component
const UserCard = ({ user, onUpdateRole, onToggleStatus, onDelete, currentUserId }) => (
  <div style={{
    padding: '1.5rem',
    backgroundColor: 'white',
    borderBottom: '1px solid #e0e0e0',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem'
  }}>
    <div style={{ flex: 1 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
        <div style={{
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          backgroundColor: user.role === 'admin' ? '#e74c3c' : '#3498db',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold',
          fontSize: '1.2rem'
        }}>
          {user.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h4 style={{ margin: '0 0 0.25rem 0', color: '#2c3e50' }}>
            {user.name}
            {user._id === currentUserId && (
              <span style={{ 
                marginLeft: '0.5rem',
                fontSize: '0.8rem',
                color: '#7f8c8d'
              }}>(You)</span>
            )}
          </h4>
          <p style={{ margin: 0, color: '#7f8c8d' }}>{user.email}</p>
        </div>
      </div>
      
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <span style={{
          backgroundColor: user.role === 'admin' ? '#e74c3c' : '#3498db',
          color: 'white',
          padding: '0.3rem 0.8rem',
          borderRadius: '15px',
          fontSize: '0.8rem',
          fontWeight: '600'
        }}>
          {user.role}
        </span>
        <span style={{
          backgroundColor: '#9b59b6',
          color: 'white',
          padding: '0.3rem 0.8rem',
          borderRadius: '15px',
          fontSize: '0.8rem'
        }}>
          {user.field}
        </span>
        <span style={{
          backgroundColor: user.isActive !== false ? '#2ecc71' : '#95a5a6',
          color: 'white',
          padding: '0.3rem 0.8rem',
          borderRadius: '15px',
          fontSize: '0.8rem'
        }}>
          {user.isActive !== false ? 'Active' : 'Inactive'}
        </span>
      </div>
    </div>

    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      {/* Role Update Dropdown */}
      <select
        value={user.role}
        onChange={(e) => onUpdateRole(user._id, e.target.value)}
        disabled={user._id === currentUserId}
        style={{
          padding: '0.5rem',
          border: '1px solid #ddd',
          borderRadius: '5px',
          backgroundColor: user._id === currentUserId ? '#f8f9fa' : 'white'
        }}
      >
        <option value="student">Student</option>
        <option value="admin">Admin</option>
      </select>

      {/* Toggle Status Button */}
      <button
        onClick={() => onToggleStatus(user._id, user.isActive !== false)}
        disabled={user._id === currentUserId}
        style={{
          padding: '0.5rem 1rem',
          backgroundColor: user.isActive !== false ? '#f39c12' : '#2ecc71',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: user._id === currentUserId ? 'not-allowed' : 'pointer',
          opacity: user._id === currentUserId ? 0.6 : 1
        }}
      >
        {user.isActive !== false ? 'Deactivate' : 'Activate'}
      </button>

      {/* Delete Button */}
      <button
        onClick={() => onDelete(user._id)}
        disabled={user._id === currentUserId}
        style={{
          padding: '0.5rem 1rem',
          backgroundColor: '#dc3545',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: user._id === currentUserId ? 'not-allowed' : 'pointer',
          opacity: user._id === currentUserId ? 0.6 : 1
        }}
      >
        Delete
      </button>
    </div>
  </div>
);

// Materials Tab Component
const MaterialsTab = ({ materials, onDelete }) => (
  <div style={{ padding: '2rem' }}>
    <h2 style={{ color: '#2c3e50', marginBottom: '1.5rem' }}>
      Content Management ({materials.length} materials)
    </h2>
    
    {materials.length === 0 ? (
      <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📚</div>
        <p>No materials found</p>
      </div>
    ) : (
      <div style={{
        display: 'grid',
        gap: '1rem'
      }}>
        {materials.map(material => (
          <MaterialCard 
            key={material._id}
            material={material}
            onDelete={onDelete}
          />
        ))}
      </div>
    )}
  </div>
);


// ✅ UPDATED: Progress Analytics Tab Component with Real Data
const ProgressAnalyticsTab = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('week'); // week, month, all
  const [error, setError] = useState('');

  useEffect(() => {
    loadProgressAnalytics();
  }, [timeRange]);

  const loadProgressAnalytics = async () => {
    try {
      setLoading(true);
      setError('');
      
      // ✅ USE REAL API CALL INSTEAD OF MOCK DATA
      const result = await adminService.getProgressAnalytics();
      
      if (result.success) {
        setAnalytics(result.data);
      } else {
        setError(result.message || 'Failed to load analytics');
        // Fallback to mock data if API fails
        setAnalytics(getMockAnalytics());
      }
    } catch (error) {
      console.error('Error loading progress analytics:', error);
      setError('Failed to connect to server');
      // Fallback to mock data
      setAnalytics(getMockAnalytics());
    } finally {
      setLoading(false);
    }
  };

  // ✅ KEEP MOCK DATA AS FALLBACK
  const getMockAnalytics = () => ({
    totalUsers: 150,
    activeUsers: 89,
    averageProgress: 42,
    totalStudyTime: 28450,
    popularFields: [
      { name: 'IT', users: 67, progress: 58 },
      { name: 'NEET', users: 45, progress: 52 },
      { name: 'IAS', users: 38, progress: 48 },
      { name: 'Banking', users: 25, progress: 41 },
      { name: 'SSC', users: 18, progress: 35 }
    ],
    userEngagement: [
      { date: 'Mon', active: 45, completed: 23 },
      { date: 'Tue', active: 52, completed: 31 },
      { date: 'Wed', active: 48, completed: 28 },
      { date: 'Thu', active: 61, completed: 35 },
      { date: 'Fri', active: 55, completed: 29 },
      { date: 'Sat', active: 72, completed: 42 },
      { date: 'Sun', active: 68, completed: 38 }
    ],
    topAchievements: [
      { name: 'Fast Learner', count: 34, icon: '⚡' },
      { name: 'Bookworm', count: 28, icon: '📚' },
      { name: 'Consistent Student', count: 22, icon: '📅' },
      { name: 'Field Master', count: 15, icon: '🏆' }
    ]
  });

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📊</div>
        <p style={{ fontSize: '1.2rem', color: '#666' }}>Loading analytics...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem' }}>
      {/* Time Range Filter */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        <h2 style={{ color: '#2c3e50', margin: 0 }}>Progress Analytics</h2>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {['week', 'month', 'all'].map(range => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: timeRange === range ? '#667eea' : '#f8f9fa',
                color: timeRange === range ? 'white' : '#666',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                textTransform: 'capitalize'
              }}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* ✅ ADDED: Error Message */}
      {error && (
        <div style={{
          padding: '1rem',
          marginBottom: '1rem',
          borderRadius: '8px',
          backgroundColor: '#f8d7da',
          color: '#721c24',
          textAlign: 'center',
          border: '1px solid #f5c6cb'
        }}>
          ⚠️ {error} - Showing sample data
        </div>
      )}

      {/* Key Metrics */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        <MetricCard 
          title="Total Users" 
          value={analytics.totalUsers} 
          change="+12%"
          icon="👥"
          color="#3498db"
        />
        <MetricCard 
          title="Active Users" 
          value={analytics.activeUsers} 
          change="+8%"
          icon="🔥"
          color="#2ecc71"
        />
        <MetricCard 
          title="Avg Progress" 
          value={`${analytics.averageProgress}%`} 
          change="+5%"
          icon="📈"
          color="#f39c12"
        />
        <MetricCard 
          title="Study Hours" 
          value={Math.round(analytics.totalStudyTime / 60)} 
          change="+15%"
          icon="⏱️"
          color="#9b59b6"
        />
      </div>

      {/* Charts and Analytics */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '2rem',
        marginBottom: '2rem'
      }}>
        {/* Popular Fields */}
        <div style={{
          backgroundColor: '#f8f9fa',
          padding: '1.5rem',
          borderRadius: '10px'
        }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>🎯 Popular Fields</h3>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {analytics.popularFields.map((field, index) => (
              <div key={index} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '1rem',
                backgroundColor: 'white',
                borderRadius: '8px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600', color: '#2c3e50' }}>
                    {field.name}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#7f8c8d' }}>
                    {field.users} users
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ 
                    fontWeight: '600', 
                    color: '#3498db',
                    marginBottom: '0.25rem'
                  }}>
                    {field.progress}%
                  </div>
                  <div style={{
                    width: '80px',
                    height: '6px',
                    backgroundColor: '#ecf0f1',
                    borderRadius: '3px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${field.progress}%`,
                      height: '100%',
                      backgroundColor: '#3498db',
                      borderRadius: '3px'
                    }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* User Engagement */}
        <div style={{
          backgroundColor: '#f8f9fa',
          padding: '1.5rem',
          borderRadius: '10px'
        }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>📅 User Engagement</h3>
          <div style={{ display: 'grid', gap: '0.5rem' }}>
            {analytics.userEngagement.map((day, index) => (
              <div key={index} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.75rem',
                backgroundColor: 'white',
                borderRadius: '6px'
              }}>
                <span style={{ fontWeight: '500', color: '#2c3e50', minWidth: '40px' }}>
                  {day.date}
                </span>
                <div style={{ flex: 1, margin: '0 1rem' }}>
                  <div style={{
                    display: 'flex',
                    height: '8px',
                    borderRadius: '4px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${(day.active / 100) * 100}%`,
                      backgroundColor: '#3498db'
                    }} />
                    <div style={{
                      width: `${(day.completed / 100) * 100}%`,
                      backgroundColor: '#2ecc71'
                    }} />
                  </div>
                </div>
                <div style={{ fontSize: '0.8rem', color: '#7f8c8d', minWidth: '80px', textAlign: 'right' }}>
                  {day.active} active, {day.completed} completed
                </div>
              </div>
            ))}
          </div>
          <div style={{ 
            display: 'flex', 
            gap: '1rem', 
            marginTop: '1rem',
            fontSize: '0.8rem',
            color: '#7f8c8d'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: '#3498db', borderRadius: '2px' }} />
              <span>Active Users</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: '#2ecc71', borderRadius: '2px' }} />
              <span>Completed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Top Achievements */}
      <div style={{
        backgroundColor: '#f8f9fa',
        padding: '1.5rem',
        borderRadius: '10px'
      }}>
        <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>🏆 Top Achievements</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem'
        }}>
          {analytics.topAchievements.map((achievement, index) => (
            <div key={index} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '1rem',
              backgroundColor: 'white',
              borderRadius: '8px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
            }}>
              <div style={{
                fontSize: '2rem',
                width: '50px',
                height: '50px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#fff3cd',
                borderRadius: '8px'
              }}>
                {achievement.icon}
              </div>
              <div>
                <div style={{ fontWeight: '600', color: '#2c3e50' }}>
                  {achievement.name}
                </div>
                <div style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>
                  {achievement.count} users
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ✅ ADDED: Metric Card Component for Progress Analytics
const MetricCard = ({ title, value, change, icon, color }) => (
  <div style={{
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    textAlign: 'center',
    borderLeft: `4px solid ${color}`
  }}>
    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
      {icon}
    </div>
    <div style={{ 
      fontSize: '2rem', 
      fontWeight: 'bold',
      color: color,
      marginBottom: '0.25rem'
    }}>
      {value}
    </div>
    <div style={{ 
      fontSize: '1rem', 
      color: '#2c3e50',
      fontWeight: '600',
      marginBottom: '0.25rem'
    }}>
      {title}
    </div>
    <div style={{ 
      fontSize: '0.8rem', 
      color: change.includes('+') ? '#2ecc71' : '#e74c3c'
    }}>
      {change} from last period
    </div>
  </div>
);

// Stat Card Component
const StatCard = ({ title, value, color, icon }) => (
  <div style={{
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    textAlign: 'center',
    borderLeft: `5px solid ${color}`,
    transition: 'transform 0.2s',
    cursor: 'pointer'
  }}>
    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>
      {icon}
    </div>
    <h3 style={{ 
      margin: '0 0 0.5rem 0', 
      color: '#2c3e50',
      fontSize: '1.1rem',
      fontWeight: '600'
    }}>
      {title}
    </h3>
    <div style={{ 
      fontSize: '2.5rem', 
      fontWeight: 'bold',
      color: color
    }}>
      {value}
    </div>
  </div>
);

// Material Card Component
const MaterialCard = ({ material, onDelete }) => (
  <div style={{
    padding: '1.5rem',
    backgroundColor: 'white',
    borderRadius: '10px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem'
  }}>
    <div style={{ flex: 1 }}>
      <h4 style={{ margin: '0 0 0.5rem 0', color: '#2c3e50' }}>
        {material.title}
      </h4>
      <p style={{ margin: '0 0 0.5rem 0', color: '#7f8c8d' }}>
        {material.description}
      </p>
      <div style={{ display: 'flex', gap: '1rem', fontSize: '0.9rem', flexWrap: 'wrap' }}>
        <span style={{
          backgroundColor: '#3498db',
          color: 'white',
          padding: '0.2rem 0.8rem',
          borderRadius: '15px'
        }}>
          {material.field}
        </span>
        <span style={{
          backgroundColor: '#9b59b6',
          color: 'white',
          padding: '0.2rem 0.8rem',
          borderRadius: '15px'
        }}>
          {material.type}
        </span>
        <span style={{
          backgroundColor: '#2ecc71',
          color: 'white',
          padding: '0.2rem 0.8rem',
          borderRadius: '15px'
        }}>
          {material.level}
        </span>
        {material.pages && (
          <span style={{ color: '#95a5a6' }}>
            {material.pages} pages
          </span>
        )}
      </div>
    </div>

    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <button
        onClick={() => onDelete(material._id)}
        style={{
          padding: '0.5rem 1rem',
          backgroundColor: '#dc3545',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Delete
      </button>
    </div>
  </div>
);

export default AdminDashboard;