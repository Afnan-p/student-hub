// frontend/src/pages/Profile.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext'; // ✅ ADDED
import { profileService } from '../services/profileService';
import Navbar from '../components/Navbar';

const Profile = () => {
  const { user, logout } = useAuth();
  const { progress, calculateOverallProgress } = useProgress(); // ✅ ADDED
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    name: '',
    email: '',
    field: ''
  });

  // Password form state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  useEffect(() => {
    if (user) {
      setProfileForm({
        name: user.name || '',
        email: user.email || '',
        field: user.field || 'General'
      });
    }
  }, [user]);

  const fields = [
    { value: 'General', label: 'General' },
    { value: 'IAS', label: 'IAS' },
    { value: 'IT', label: 'IT' },
    { value: 'NEET', label: 'NEET' },
    { value: 'Banking', label: 'Banking' },
    { value: 'SSC', label: 'SSC' },
    { value: 'GATE', label: 'GATE' }
  ];

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const result = await profileService.updateProfile(profileForm);
      if (result.success) {
        setMessage('Profile updated successfully!');
        // Update local storage
        const updatedUser = { ...user, ...profileForm };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        window.location.reload(); // Refresh to show updated data
      }
    } catch (error) {
      setMessage(error.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setMessage('New passwords do not match');
      setLoading(false);
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      setMessage('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    try {
      const result = await profileService.changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword
      });

      if (result.success) {
        setMessage('Password changed successfully!');
        setPasswordForm({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        });
      }
    } catch (error) {
      setMessage(error.message || 'Failed to change password');
    } finally {
      setLoading(false);
    }
  };

  // ✅ ADDED: Progress tracking helper functions
  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const getTopFields = () => {
    const fields = Object.entries(progress)
      .map(([fieldName, fieldProgress]) => ({
        name: fieldName,
        progress: fieldProgress.progressPercentage || 0,
        timeSpent: fieldProgress.totalTimeSpent || 0,
        completed: fieldProgress.completedMaterials?.length || 0
      }))
      .sort((a, b) => b.progress - a.progress)
      .slice(0, 3); // Top 3 fields

    return fields;
  };

  const getRecentAchievements = () => {
    const allAchievements = [];
    Object.values(progress).forEach(fieldProgress => {
      if (fieldProgress.achievements) {
        allAchievements.push(...fieldProgress.achievements);
      }
    });
    
    // Sort by most recent and get latest 3
    return allAchievements
      .sort((a, b) => new Date(b.earnedAt) - new Date(a.earnedAt))
      .slice(0, 3);
  };

  const overallProgress = calculateOverallProgress();
  const topFields = getTopFields();
  const recentAchievements = getRecentAchievements();

  if (!user) {
    return (
      <div>

        <div style={{ padding: '2rem', textAlign: 'center' }}>
          <h2>Please log in to view your profile</h2>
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
          maxWidth: '1000px', // ✅ Increased width for progress section
          margin: '0 auto',
          backgroundColor: 'white',
          borderRadius: '15px',
          overflow: 'hidden',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
        }}>
          {/* Profile Header */}
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '2rem',
            textAlign: 'center'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem',
              fontSize: '2rem'
            }}>
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <h1 style={{ margin: 0, fontSize: '2rem' }}>{user.name}</h1>
            <p style={{ margin: '0.5rem 0 0 0', opacity: 0.8 }}>{user.email}</p>
            <div style={{
              display: 'inline-block',
              backgroundColor: 'rgba(255,255,255,0.2)',
              padding: '0.3rem 1rem',
              borderRadius: '20px',
              marginTop: '0.5rem',
              fontSize: '0.9rem'
            }}>
              {user.field} • {user.role}
            </div>
          </div>

          {/* ✅ ADDED: Progress Overview Section */}
          <div style={{ 
            padding: '1.5rem', 
            borderBottom: '1px solid #e0e0e0',
            backgroundColor: '#f8f9fa'
          }}>
            <h3 style={{ 
              color: '#2c3e50', 
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              📊 Learning Progress
            </h3>

            {/* Overall Progress Stats */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '1rem',
              marginBottom: '1.5rem'
            }}>
              <div style={{
                backgroundColor: 'white',
                padding: '1rem',
                borderRadius: '8px',
                textAlign: 'center',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                <div style={{ 
                  fontSize: '1.5rem', 
                  fontWeight: 'bold',
                  color: '#3498db'
                }}>
                  {overallProgress}%
                </div>
                <div style={{ fontSize: '0.8rem', color: '#7f8c8d' }}>
                  Overall
                </div>
              </div>

              <div style={{
                backgroundColor: 'white',
                padding: '1rem',
                borderRadius: '8px',
                textAlign: 'center',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                <div style={{ 
                  fontSize: '1.5rem', 
                  fontWeight: 'bold',
                  color: '#e74c3c'
                }}>
                  {Object.keys(progress).length}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#7f8c8d' }}>
                  Active Fields
                </div>
              </div>

              <div style={{
                backgroundColor: 'white',
                padding: '1rem',
                borderRadius: '8px',
                textAlign: 'center',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                <div style={{ 
                  fontSize: '1.5rem', 
                  fontWeight: 'bold',
                  color: '#2ecc71'
                }}>
                  {Object.values(progress).reduce((total, field) => 
                    total + (field.completedMaterials?.length || 0), 0
                  )}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#7f8c8d' }}>
                  Completed
                </div>
              </div>
            </div>

            {/* Top Fields */}
            {topFields.length > 0 && (
              <div>
                <h4 style={{ 
                  color: '#495057', 
                  marginBottom: '0.75rem',
                  fontSize: '0.9rem'
                }}>
                  🎯 Top Fields
                </h4>
                <div style={{ display: 'grid', gap: '0.5rem' }}>
                  {topFields.map((field, index) => (
                    <div key={index} style={{
                      backgroundColor: 'white',
                      padding: '0.75rem',
                      borderRadius: '6px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.8rem'
                    }}>
                      <span style={{ fontWeight: '500', textTransform: 'uppercase' }}>
                        {field.name}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontWeight: 'bold', color: '#3498db' }}>
                          {field.progress}%
                        </span>
                        <div style={{
                          width: '60px',
                          height: '4px',
                          backgroundColor: '#ecf0f1',
                          borderRadius: '2px',
                          overflow: 'hidden'
                        }}>
                          <div style={{
                            width: `${field.progress}%`,
                            height: '100%',
                            backgroundColor: '#3498db',
                            borderRadius: '2px'
                          }} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recent Achievements */}
            {recentAchievements.length > 0 && (
              <div style={{ marginTop: '1rem' }}>
                <h4 style={{ 
                  color: '#495057', 
                  marginBottom: '0.75rem',
                  fontSize: '0.9rem'
                }}>
                  🏆 Recent Achievements
                </h4>
                <div style={{ 
                  display: 'flex', 
                  gap: '0.5rem',
                  flexWrap: 'wrap'
                }}>
                  {recentAchievements.map((achievement, index) => (
                    <div key={index} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.5rem 0.75rem',
                      backgroundColor: '#fff3cd',
                      borderRadius: '15px',
                      border: '1px solid #ffeaa7',
                      fontSize: '0.7rem'
                    }}>
                      <span>{achievement.icon}</span>
                      <span style={{ fontWeight: '500' }}>
                        {achievement.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {topFields.length === 0 && (
              <div style={{
                textAlign: 'center',
                padding: '1rem',
                color: '#7f8c8d',
                fontSize: '0.9rem'
              }}>
                Start learning to track your progress! Visit any field and mark materials as completed.
              </div>
            )}
          </div>

          {/* Navigation Tabs */}
          <div style={{
            display: 'flex',
            borderBottom: '1px solid #e0e0e0'
          }}>
            <button
              onClick={() => setActiveTab('profile')}
              style={{
                flex: 1,
                padding: '1rem',
                border: 'none',
                backgroundColor: activeTab === 'profile' ? '#f8f9fa' : 'white',
                fontWeight: activeTab === 'profile' ? '600' : '400',
                color: activeTab === 'profile' ? '#667eea' : '#666',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              📝 Edit Profile
            </button>
            <button
              onClick={() => setActiveTab('password')}
              style={{
                flex: 1,
                padding: '1rem',
                border: 'none',
                backgroundColor: activeTab === 'password' ? '#f8f9fa' : 'white',
                fontWeight: activeTab === 'password' ? '600' : '400',
                color: activeTab === 'password' ? '#667eea' : '#666',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              🔒 Change Password
            </button>
          </div>

          {/* Message Display */}
          {message && (
            <div style={{
              padding: '1rem',
              margin: '1rem',
              borderRadius: '8px',
              backgroundColor: message.includes('success') ? '#d4edda' : '#f8d7da',
              color: message.includes('success') ? '#155724' : '#721c24',
              textAlign: 'center'
            }}>
              {message}
            </div>
          )}

          {/* Profile Edit Form */}
          {activeTab === 'profile' && (
            <div style={{ padding: '2rem' }}>
              <h2 style={{ color: '#2c3e50', marginBottom: '1.5rem' }}>
                Edit Profile
              </h2>
              
              <form onSubmit={handleProfileUpdate}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    color: '#2c3e50',
                    fontWeight: '600'
                  }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({
                      ...profileForm,
                      name: e.target.value
                    })}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      border: '2px solid #e0e0e0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                    required
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    color: '#2c3e50',
                    fontWeight: '600'
                  }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm({
                      ...profileForm,
                      email: e.target.value
                    })}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      border: '2px solid #e0e0e0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                    required
                  />
                </div>

                <div style={{ marginBottom: '2rem' }}>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    color: '#2c3e50',
                    fontWeight: '600'
                  }}>
                    Field of Interest
                  </label>
                  <select
                    value={profileForm.field}
                    onChange={(e) => setProfileForm({
                      ...profileForm,
                      field: e.target.value
                    })}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      border: '2px solid #e0e0e0',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      backgroundColor: 'white'
                    }}
                  >
                    {fields.map(field => (
                      <option key={field.value} value={field.value}>
                        {field.label}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    backgroundColor: loading ? '#95a5a6' : '#3498db',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    cursor: loading ? 'not-allowed' : 'pointer'
                  }}
                >
                  {loading ? 'Updating...' : 'Update Profile'}
                </button>
              </form>
            </div>
          )}

          {/* Password Change Form */}
          {activeTab === 'password' && (
            <div style={{ padding: '2rem' }}>
              <h2 style={{ color: '#2c3e50', marginBottom: '1.5rem' }}>
                Change Password
              </h2>
              
              <form onSubmit={handlePasswordChange}>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    color: '#2c3e50',
                    fontWeight: '600'
                  }}>
                    Current Password
                  </label>
                  <input
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) => setPasswordForm({
                      ...passwordForm,
                      currentPassword: e.target.value
                    })}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      border: '2px solid #e0e0e0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                    required
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    color: '#2c3e50',
                    fontWeight: '600'
                  }}>
                    New Password
                  </label>
                  <input
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) => setPasswordForm({
                      ...passwordForm,
                      newPassword: e.target.value
                    })}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      border: '2px solid #e0e0e0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                    required
                  />
                </div>

                <div style={{ marginBottom: '2rem' }}>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    color: '#2c3e50',
                    fontWeight: '600'
                  }}>
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => setPasswordForm({
                      ...passwordForm,
                      confirmPassword: e.target.value
                    })}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      border: '2px solid #e0e0e0',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: '100%',
                    padding: '1rem',
                    backgroundColor: loading ? '#95a5a6' : '#2ecc71',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    cursor: loading ? 'not-allowed' : 'pointer'
                  }}
                >
                  {loading ? 'Changing...' : 'Change Password'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;