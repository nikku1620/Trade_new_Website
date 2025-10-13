// components/ProjectSectionOptimized.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const ProjectSectionOptimized = () => {
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    // Initialize Wow.js animations
    if (typeof window !== 'undefined') {
      const WOW = require('wow.js');
      new WOW().init();
    }
  }, []);

  const tabs = [
    { id: 'all', label: 'All Project', delay: '.2s' },
    { id: 'Marketing', label: 'Marketing', delay: '.4s' },
    { id: 'Optimization', label: 'Optimization', delay: '.6s' },
    { id: 'Consulting', label: 'Consulting', delay: '.8s' }
  ];

  const projects = [
    { 
      id: 1, 
      image: '/assets/images/home-4/project/project-01.jpg', 
      title: 'Finance Management',
      categories: ['all', 'Marketing', 'Optimization', 'Consulting'],
      delay: '.2s',
      colClass: 'col-xl-3 col-lg-6 col-md-6'
    },
    { 
      id: 2, 
      image: '/assets/images/home-4/project/project-02.jpg', 
      title: 'Finance Management',
      categories: ['all', 'Marketing'],
      delay: '.4s',
      colClass: 'col-xl-3 col-lg-6 col-md-6'
    },
    { 
      id: 3, 
      image: '/assets/images/home-4/project/project-03.jpg', 
      title: 'Finance Management',
      categories: ['all', 'Optimization'],
      delay: '.6s',
      colClass: 'col-xl-6 col-lg-6 col-md-6'
    },
    { 
      id: 4, 
      image: '/assets/images/home-4/project/project-04.jpg', 
      title: 'Finance Management',
      categories: ['all', 'Consulting'],
      delay: '.2s',
      colClass: 'col-xl-6 col-lg-6 col-md-6'
    },
    { 
      id: 5, 
      image: '/assets/images/home-4/project/project-05.jpg', 
      title: 'Finance Management',
      categories: ['all', 'Marketing', 'Consulting'],
      delay: '.4s',
      colClass: 'col-xl-3 col-lg-6 col-md-6'
    },
    { 
      id: 6, 
      image: '/assets/images/home-4/project/project-06.jpg', 
      title: 'Finance Management',
      categories: ['all', 'Optimization'],
      delay: '.6s',
      colClass: 'col-xl-3 col-lg-6 col-md-6'
    }
  ];

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(project => project.categories.includes(activeTab));

  const ProjectCard = ({ project, showAnimation = true }) => (
    <div 
      className={`${project.colClass} ${showAnimation ? 'wow fadeInUp' : ''}`}
      data-wow-delay={showAnimation ? project.delay : ''}
    >
      <div className="project-image-4">
        <img src={project.image} alt={project.title} />
        <h3 className="title">
          <Link to="/page-project-details">{project.title}</Link>
        </h3>
      </div>
    </div>
  );

  const TabContent = ({ tabId }) => {
    const projectsToShow = tabId === 'all' 
      ? projects 
      : projects.filter(project => project.categories.includes(tabId));
    
    const showAnimation = tabId === 'all';

    return (
      <div className={`tab-pane fade ${activeTab === tabId ? 'show active' : ''}`}>
        <div className="row">
          {projectsToShow.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              showAnimation={showAnimation}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <section className="project-section-4 fix section-padding">
      <div className="auto-container">
        <div className="sec-title">
          <div className="row g-4 justify-content-between align-items-center">
            <div className="col-xl-5">
              <h6 className="sub-title wow fadeInUp">
                <span className="triangle triangle1"></span>
                <span className="triangle triangle2"></span>
                Case Studies
              </h6>
              <h2 className="wow fadeInUp animated" data-wow-delay=".2s">
                Where imagination takes canter stage
              </h2>
            </div>
            <div className="col-xl-7">
              <ul className="nav justify-content-end">
                {tabs.map((tab) => (
                  <li key={tab.id} className="nav-item wow fadeInUp" data-wow-delay={tab.delay}>
                    <button
                      onClick={() => setActiveTab(tab.id)}
                      className={`nav-link ${activeTab === tab.id ? 'active' : ''}`}
                    >
                      {tab.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      <div className="project-wrapper-4">
        <div className="tab-content">
          {tabs.map((tab) => (
            <TabContent key={tab.id} tabId={tab.id} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectSectionOptimized;