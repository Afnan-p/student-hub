// frontend/src/components/ProgressDisplay.jsx - CREATE THIS
import React, { useState, useEffect } from 'react';
import { progressService } from '../services/progressService';
import { useAuth } from '../context/AuthContext';

const ProgressDisplay = ({ fieldName }) => {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      loadProgress();
    }
  }, [fieldName, user]);

  const loadProgress = async () => {
    try {
      const response = await progressService.getFieldProgress(fieldName);
      setProgress(response.data);
    } catch (error) {
      console.error('Error loading progress:', error);
      // Create default progress if none exists
      setProgress({
        field: fieldName,
        completedMaterials: [],
        totalTimeSpent: 0,
        skillLevel: 'beginner',
        progressPercentage: 0,
        totalMaterials: 0,
        achievements: []
      });
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const getSkillLevelColor = (level) => {
    switch (level) {
      case 'beginner': return '#3498db';
      case 'intermediate': return '#f39c12';
      case 'advanced': return '#2ecc71';
      default: return '#95a5a6';
    }
  };

  if (loading) {
    return (
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '1.5rem',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        marginBottom: '2rem',
        textAlign: 'center'
      }}>
        Loading your progress...
      </div>
    );
  }

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '1.5rem',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      marginBottom: '2rem'
    }}>
      <h3 style={{ 
        margin: '0 0 1rem 0', 
        color: '#2c3e50',
        fontSize: '1.3rem'
      }}>
        📊 Your Progress in {fieldName}
      </h3>
      
      {/* Progress Bar */}
      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '0.5rem'
        }}>
          <span style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>
            Completion
          </span>
          <span style={{ 
            fontWeight: '600', 
            color: '#2c3e50',
            fontSize: '1.1rem'
          }}>
            {progress.progressPercentage}%
          </span>
        </div>
        <div style={{
          width: '100%',
          height: '12px',
          backgroundColor: '#ecf0f1',
          borderRadius: '6px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${progress.progressPercentage}%`,
            height: '100%',
            backgroundColor: '#3498db',
            borderRadius: '6px',
            transition: 'width 0.5s ease'
          }} />
        </div>
        <div style={{
          fontSize: '0.8rem',
          color: '#7f8c8d',
          marginTop: '0.25rem'
        }}>
          {progress.completedMaterials?.length || 0} materials completed
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '1rem',
        marginBottom: '1.5rem'
      }}>
        <div style={{
          textAlign: 'center',
          padding: '1rem',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px'
        }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#3498db' }}>
            {progress.completedMaterials?.length || 0}
          </div>
          <div style={{ fontSize: '0.8rem', color: '#7f8c8d' }}>
            Completed
          </div>
        </div>

        <div style={{
          textAlign: 'center',
          padding: '1rem',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px'
        }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#e74c3c' }}>
            {formatTime(progress.totalTimeSpent)}
          </div>
          <div style={{ fontSize: '0.8rem', color: '#7f8c8d' }}>
            Time Spent
          </div>
        </div>

        <div style={{
          textAlign: 'center',
          padding: '1rem',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px'
        }}>
          <div style={{ 
            fontSize: '1rem', 
            fontWeight: 'bold', 
            color: getSkillLevelColor(progress.skillLevel),
            textTransform: 'capitalize'
          }}>
            {progress.skillLevel}
          </div>
          <div style={{ fontSize: '0.8rem', color: '#7f8c8d' }}>
            Skill Level
          </div>
        </div>
      </div>

      {/* Achievements */}
      {progress.achievements && progress.achievements.length > 0 && (
        <div>
          <h4 style={{ 
            margin: '0 0 0.75rem 0', 
            color: '#2c3e50',
            fontSize: '1rem'
          }}>
            🏆 Achievements
          </h4>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {progress.achievements.map((achievement, index) => (
              <div key={index} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.5rem 0.75rem',
                backgroundColor: '#fff3cd',
                borderRadius: '20px',
                border: '1px solid #ffeaa7'
              }}>
                <span style={{ fontSize: '1rem' }}>{achievement.icon}</span>
                <span style={{ 
                  fontSize: '0.8rem', 
                  fontWeight: '500',
                  color: '#856404'
                }}>
                  {achievement.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgressDisplay;