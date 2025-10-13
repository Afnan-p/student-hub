// frontend/src/components/ProgressDashboard.jsx
import React, { useState, useEffect } from 'react';
import { progressService } from '../services/progressService';

const ProgressDashboard = () => {
  const [progress, setProgress] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    try {
      const response = await progressService.getProgress();
      setProgress(response.data);
    } catch (error) {
      console.error('Error loading progress:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading your progress...</div>;

  return (
    <div className="progress-dashboard">
      <h2>📊 Your Learning Progress</h2>
      
      <div className="progress-grid">
        {Object.entries(progress).map(([field, data]) => (
          <div key={field} className="progress-card">
            <h3>{field}</h3>
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${data.progressPercentage}%` }}
              ></div>
            </div>
            <div className="progress-stats">
              <span>{data.progressPercentage}% Complete</span>
              <span>⏱️ {Math.round(data.totalTimeSpent / 60)}min</span>
              <span>🎯 {data.skillLevel}</span>
            </div>
            <div className="completed-count">
              ✅ {data.completedMaterials?.length || 0} materials completed
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressDashboard;