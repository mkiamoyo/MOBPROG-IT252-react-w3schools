import React, { createContext, useReducer } from 'react';

// Create a Context to share theme information
export const ThemeContext = createContext();

// Reducer function handles theme actions
const themeReducer = (state, action) => {
  switch (action.type) {

    // Toggle between light and dark mode
    case 'TOGGLE_THEME':
      return { darkMode: !state.darkMode };

    // Return the current state for unknown actions
    default:
      return state;
  }
};

// ThemeProvider makes the theme available to child components
export const ThemeProvider = ({ children }) => {

  // useReducer manages the theme state
  const [state, dispatch] = useReducer(themeReducer, {
    darkMode: false
  });

  return (
    // Share state and dispatch with child components
    <ThemeContext.Provider value={{ state, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
};