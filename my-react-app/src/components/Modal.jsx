import React from 'react';

// Import createPortal to render the modal outside the main DOM hierarchy
import { createPortal } from 'react-dom';

// Modal component receives information through props
const Modal = ({ isOpen, onClose, projectTitle }) => {

  // Conditional rendering: do not display the modal if it is closed
  const modalRoot = document.getElementById('modal-root');

  if (!isOpen || !modalRoot) {
    return null;
  }

  // React Portal renders the modal inside modal-root
  return createPortal(

    // Modal background overlay
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 51, 102, 0.65)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
        padding: '20px'
      }}
    >

      {/* Modal content card */}
      <div
        style={{
          background: 'linear-gradient(135deg, #f0fcf6, #ffffff, #f1edfc)',
          padding: '2rem',
          borderRadius: '20px',
          maxWidth: '400px',
          width: '100%',
          boxShadow: '0 10px 35px rgba(0,0,0,0.2)',
          textAlign: 'center'
        }}
      >

        {/* Displays the selected project title */}
        <h2 style={{ color: '#003366', marginBottom: '15px' }}>
          {projectTitle}
        </h2>

        {/* Project description */}
        <p style={{ color: '#54766d', lineHeight: '1.7' }}>
          Built during my 2nd Year at Asia Pacific College.
          Ready for a live demo!
        </p>

        {/* Close button triggers the onClose function */}
        <button
          type="button"
          onClick={onClose}
          style={{
            marginTop: '1.5rem',
            backgroundColor: '#70c9b0',
            color: '#ffffff',
            border: 'none',
            borderRadius: '50px',
            padding: '10px 25px',
            cursor: 'pointer'
          }}
        >
          Close
        </button>

      </div>
    </div>,

    // Target DOM element for the React Portal
    modalRoot
  );
};

// Export Modal for reuse in App.jsx
export default Modal;