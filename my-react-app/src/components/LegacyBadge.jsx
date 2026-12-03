import React, { Component } from 'react';

// LegacyBadge Class Component
class LegacyBadge extends Component {

  // Constructor initializes the component
  constructor(props) {
    super(props);

    // State stores the student's campus information
    this.state = {
      campus: "Magallanes, Makati City"
    };
  }

  // Render method displays the component
  render() {
    return (

      // APC student banner
      <div className="apc-banner" title="Official Student Status">

        {/* Display student course and campus information */}
        <p>
          BSIT Sophomore • Asia Pacific College
          ({this.state.campus})
        </p>

      </div>
    );
  }
}

// Export component for use in other files
export default LegacyBadge;
