import React from 'react';

// ProjectCard receives information from its parent through props
const ProjectCard = ({
  title,
  course,
  techStack,
  isCompleted,
  onSelect
}) => {

  // CSS-in-JS: styling is stored in a JavaScript object
  const cardStyle = {
    border: '1px solid #d9eee7',
    borderRadius: '16px',
    padding: '1.5rem',
    backgroundColor: isCompleted ? '#ffffff' : '#f0fcf6',
    boxShadow: '0 4px 15px rgba(83, 145, 128, 0.12)',
    transition: '0.3s ease'
  };

  // Conditional rendering using an if statement
  let statusBadge;

  if (isCompleted) {
    statusBadge = (
      <span style={{ color: '#539d89', fontWeight: 'bold' }}>
        ✓ Completed
      </span>
    );
  } else {
    statusBadge = (
      <span style={{ color: '#c18b35', fontWeight: 'bold' }}>
        ⏳ Ongoing APC Project
      </span>
    );
  }

  return (
    // Main project card container
    <div style={cardStyle}>

      {/* JSX expression displays the project title */}
      <h3 style={{ color: '#003366' }}>
        {title}
      </h3>

      {/* Displays the subject or course */}
      <p>
        <small>Subject: {course}</small>
      </p>

      {/* Displays the technology stack */}
      <p style={{ color: '#54766d' }}>
        Tech: {techStack.join(', ')}
      </p>

      {/* Displays the project status */}
      <div style={{ margin: '15px 0' }}>
        {statusBadge}
      </div>

      {/* React event: calls onSelect when clicked */}
      <button
        type="button"
        onClick={() => onSelect(title)}
        style={{
          background: 'linear-gradient(135deg, #70c9b0, #8bd3e6)',
          color: '#ffffff',
          border: 'none',
          borderRadius: '50px',
          padding: '10px 20px',
          cursor: 'pointer'
        }}
      >
        View Details ✦
      </button>

    </div>
  );
};

// Export ProjectCard for use in App.jsx
export default ProjectCard;