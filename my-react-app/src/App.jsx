import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useTransition,
  useContext,
  Suspense,
  lazy
} from 'react';

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from 'react-router-dom';

// Import Theme Context
import {
  ThemeProvider,
  ThemeContext
} from './context/ThemeContext';

// Import CSS Module
import headerStyles from './components/Header.module.css';

// Import React Components
import Header from './components/Header';
import LegacyBadge from './components/LegacyBadge';
import ProjectCard from './components/ProjectCard';
import Modal from './components/Modal';

// Import Higher Order Component
import withLogger from './hoc/withLogger';

// Import global styling
import './styles/global.css';
import './styles/variables.scss';

// React Suspense: Lazy load ContactForm
const ContactForm = lazy(() =>
  import('./components/ContactForm')
);

// HOC: Wrap ProjectCard with logging functionality
const LoggedProjectCard = withLogger(
  ProjectCard,
  'ProjectCard'
);

// Main Portfolio Content
const PortfolioContent = () => {

  // useContext accesses the shared theme state
  const { state, dispatch } = useContext(ThemeContext);

  // useState manages selected project and filter
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('ALL');

  // useTransition handles non-urgent UI updates
  const [isPending, startTransition] = useTransition();

  // Sample APC student projects
  const projects = [
    {
      id: 1,
      title: 'APC Shuttle Tracker',
      course: 'MOBPROG',
      techStack: ['React Native', 'Firebase'],
      isCompleted: true
    },
    {
      id: 2,
      title: 'Makati Cafeteria Queue App',
      course: 'WEBPROG',
      techStack: ['React', 'Node.js'],
      isCompleted: false
    },
    {
      id: 3,
      title: 'SoCIT Org Portal',
      course: 'SYSARCH',
      techStack: ['React', 'Sass'],
      isCompleted: true
    }
  ];

  // useEffect updates the browser tab title
  useEffect(() => {
    document.title = state.darkMode
      ? 'Mari Amoyo | Dark Portfolio'
      : 'Mari Amoyo | APC Portfolio';
  }, [state.darkMode]);

  // useMemo caches the filtered project list
  const filteredProjects = useMemo(() => {
    return projects.filter(project =>
      filter === 'ALL' ? true : project.isCompleted
    );
  }, [filter]);

  // useCallback memoizes the project selection handler
  const handleSelectProject = useCallback((title) => {
    setSelectedProject(title);
  }, []);

  // useTransition handles project filter changes
  const handleFilterChange = (newFilter) => {
    startTransition(() => {
      setFilter(newFilter);
    });
  };

  return (
    <div
      style={{
        backgroundColor: state.darkMode ? '#17312e' : '#f4fbf7',
        color: state.darkMode ? '#ffffff' : '#315e58',
        minHeight: '100vh',
        transition: 'background-color 0.3s ease'
      }}
    >

      {/* APC Student Badge */}
      <LegacyBadge />

      {/* Navigation using CSS Modules and React Router */}
      <nav className={headerStyles.navbar}>
        <h2>Mari Krisha Iana C. Amoyo</h2>

        <div>
          <Link to="/" style={{ color: 'white', marginRight: '15px' }}>
            Projects
          </Link>

          <Link to="/contact" style={{ color: 'white', marginRight: '15px' }}>
            Contact
          </Link>

          {/* Theme toggle using Context API */}
          <button
            onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
          >
            {state.darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </nav>

      <main className="container">

        {/* Portfolio introduction */}
        <section id="home" style={{ padding: '2rem 0' }}>
          <p style={{ color: '#70a99a' }}>
            ✦ ASIA PACIFIC COLLEGE STUDENT PORTFOLIO
          </p>

          <h1 style={{ color: state.darkMode ? '#a8e6cf' : '#003366' }}>
            Hello, I'm Mari Krisha! ✨
          </h1>

          <p>
            Welcome to my personal portfolio. Explore my projects,
            skills, and academic journey.
          </p>
        </section>

        <Routes>

          {/* Projects Page */}
          <Route
            path="/"
            element={
              <>
                <h2>My Projects</h2>

                {/* Project filters */}
                <div style={{ margin: '1rem 0' }}>

                  <button
                    onClick={() => handleFilterChange('ALL')}
                  >
                    All Projects
                  </button>

                  <button
                    onClick={() => handleFilterChange('COMPLETED')}
                    style={{ marginLeft: '10px' }}
                  >
                    Completed Only
                  </button>

                  {isPending && <span> Filtering...</span>}
                </div>

                {/* React Lists using .map() */}
                <div className="project-grid">
                  {filteredProjects.map(project => (
                    <LoggedProjectCard
                      key={project.id}
                      {...project}
                      onSelect={handleSelectProject}
                    />
                  ))}
                </div>
              </>
            }
          />

          {/* Contact Page with Suspense */}
          <Route
            path="/contact"
            element={
              <Suspense fallback={<div>Loading Contact Form...</div>}>
                <ContactForm />
              </Suspense>
            }
          />

        </Routes>
      </main>

      {/* React Portal Modal */}
      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        projectTitle={selectedProject}
      />

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: '2rem',
        color: '#70a99a'
      }}>
        © 2026 Mari Krisha Iana C. Amoyo | Asia Pacific College
      </footer>

    </div>
  );
};

// Main App Component
export default function App() {
  return (
    // ThemeProvider shares theme state with the entire application
    <ThemeProvider>
      <Router>
        <PortfolioContent />
      </Router>
    </ThemeProvider>
  );
}