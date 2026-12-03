import React, { useEffect } from 'react';

// Higher Order Component (HOC)
// This function receives a component and its name
const withLogger = (WrappedComponent, componentName) => {

    // Return a new component with additional functionality
    return (props) => {

        // useEffect runs when the component is mounted
        // This logs when a recruiter views a portfolio section
        useEffect(() => {
            console.log(`Recruiter viewed: ${componentName}`);
        }, []);

        // Render the original component
        // Spread Operator passes all props to the wrapped component
        return <WrappedComponent {...props} />;
    };

};

// Export the HOC so other components can use it
export default withLogger;