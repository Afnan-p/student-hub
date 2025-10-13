// frontend/src/pages/ProgressPage.jsx
import React from 'react';
import ProgressDisplay from '../components/ProgressDisplay';

const ProgressPage = () => {
  const fields = ['IAS', 'IT', 'NEET', 'Banking', 'SSC', 'GATE'];

  return (
    <div style={{ 
      padding: '2rem',
      backgroundColor: '#f8f9fa',
      minHeight: '100vh'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ 
          marginBottom: '2rem', 
          color: '#2c3e50',
          textAlign: 'center'
        }}>
          📊 My Learning Progress
        </h1>
        
        <div style={{
          display: 'grid',
          gap: '1.5rem'
        }}>
          {fields.map(field => (
            <ProgressDisplay key={field} fieldName={field} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgressPage;