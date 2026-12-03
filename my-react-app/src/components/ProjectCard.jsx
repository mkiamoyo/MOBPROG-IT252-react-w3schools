import React from 'react';

// Destructure props received from the parent component
const ProjectCard = ({
  title,
  course,
  techStack,
  isCompleted,
  onSelect
}) => {

  // CSS-in-JS Object
  const cardStyle = {
    border: '1px solid #d9eee7',
    borderRadius: '16px',
    padding: '1.2rem',
    backgroundColor: isCompleted ? '#ffffff' : '#f0fcf6',
    boxShadow: '0 4px 15px rgba(83,145,128,0.12)'
  };

  // JSX If Statement using a variable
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
    <div style={cardStyle}>

      {/* JSX Expression displays project title */}
      <h3 style={{ color: '#003366' }}>{title}</h3>

      {/* Displays course information */}
      <p><small>Subject: {course}</small></p>

      {/* Displays the technology stack */}
      <p>Tech: {techStack.join(', ')}</p>

      {/* Displays project status */}
      <div style={{ margin: '10px 0' }}>
        {statusBadge}
      </div>

      {/* React Event handles button click */}
      <button
        type="button"
        onClick={() => onSelect(title)}
      >
        View Details
      </button>

    </div>
  );
};

// Export component for reuse
export default ProjectCard;