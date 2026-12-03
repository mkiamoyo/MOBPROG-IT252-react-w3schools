import React from 'react';
import ReactDOM from 'react-dom';

// Modal component receives information through props
const Modal = ({ isOpen, onClose, projectTitle }) => {

  // Conditional Rendering: hide modal when it is closed
  if (!isOpen) return null;

  // React Portal renders the modal outside the main DOM hierarchy
  return ReactDOM.createPortal(

    // Modal background overlay
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,51,102,0.65)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>

      {/* Modal content card */}
      <div style={{
        background: 'linear-gradient(135deg, #f0fcf6, #ffffff, #f1edfc)',
        padding: '2rem',
        borderRadius: '20px',
        maxWidth: '400px',
        width: '100%'
      }}>

        {/* Selected project title */}
        <h2 style={{ color: '#003366' }}>
          {projectTitle}
        </h2>

        {/* Project description */}
        <p style={{ color: '#54766d' }}>
          Built during my 2nd Year at Asia Pacific College.
          Ready for live demo!
        </p>

        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          style={{ marginTop: '1rem' }}
        >
          Close
        </button>

      </div>
    </div>,

    // Target element for the React Portal
    document.getElementById('modal-root')
  );
};

// Export Modal component
export default Modal;