import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'Online Food Ordering App',
      description: 'A full-featured food ordering platform with real-time order tracking, payment integration, and admin dashboard.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe API'],
      github: '#',
      demo: '#',
      featured: true
    },
    {
      title: 'Trading Application',
      description: 'React-based trading platform with Node.js backend and MySQL database for financial data analysis and trading operations.',
      tech: ['React', 'Node.js', 'MySQL', 'Chart.js', 'Socket.io'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Smart Arduino-powered Baby Cradle',
      description: 'IoT-based automatic swinging baby cradle with sensors for motion detection, temperature monitoring, and mobile app control.',
      tech: ['Arduino', 'C++', 'IoT', 'Mobile App', 'Sensors'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Data Science & ML Project',
      description: 'Comprehensive data analysis project implementing LSTM, XGBoost, and K-Means algorithms for predictive modeling.',
      tech: ['Python', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy'],
      github: '#',
      demo: '#'
    },
  ];

  return (
    <section id="projects" className="section-padding bg-dark-200/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A selection of projects showcasing my skills in web development and software engineering
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className={`glass-dark p-6 rounded-2xl border border-gray-800 hover:border-primary/30 transition-all duration-500 card-hover ${project.featured ? 'md:col-span-2' : ''}`}>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-2/3">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                    {project.featured && (
                      <span className="px-3 py-1 bg-gradient-to-r from-primary to-secondary rounded-full text-sm font-medium">
                        Featured
                      </span>
                    )}
                  </div>
                  
                  <p className="text-gray-400 mb-6">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, techIdx) => (
                      <span key={techIdx} className="px-3 py-1 bg-dark-100 rounded-full text-sm text-gray-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <a href={project.github} className="btn-secondary flex items-center gap-2">
                      <FaGithub /> GitHub
                    </a>
                    <a href={project.demo} className="btn-primary flex items-center gap-2">
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  </div>
                </div>
                
                <div className="md:w-1/3">
                  <div className="h-48 md:h-full rounded-xl bg-gradient-to-br from-dark-100 to-dark-200 border border-gray-800 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl mb-4">🚀</div>
                      <p className="text-gray-400">Project Preview</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;