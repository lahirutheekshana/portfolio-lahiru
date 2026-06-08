import React from 'react';
import { FaGraduationCap, FaCertificate, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';

const Education = () => {
  const educationItems = [
    {
      degree: 'Diploma in Software Engineering',
      institution: 'National Institute of Business Management (NIBM)',
      period: '2023 - Present',
      description: 'Comprehensive software engineering program covering full-stack development, algorithms, database design, and software architecture.',
      highlights: ['Web Development', 'Database Systems', 'Software Engineering Principles', 'Project Management']
    },
    {
      degree: 'Technical Workshops & Seminars',
      institution: 'Various Institutions',
      period: '2022 - 2023',
      description: 'Participated in multiple workshops and technical training sessions to enhance practical skills.',
      highlights: ['React Development Workshop', 'Node.js Bootcamp', 'Git & GitHub Masterclass', 'UI/UX Design Principles']
    },
  ];

  const certifications = [
    { name: 'Web Development Fundamentals', issuer: 'Online Platform', year: '2023' },
    { name: 'React.js Certification', issuer: 'Coding Academy', year: '2023' },
    { name: 'Database Design & SQL', issuer: 'Tech Institute', year: '2022' },
  ];

  return (
    <section id="education" className="section-padding">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Education & Training</h2>
          <p className="section-subtitle">
            Academic background and continuous learning journey
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Education Timeline */}
          <div className="lg:col-span-2">
            <div className="space-y-8 relative">
              {/* Timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-secondary hidden lg:block"></div>
              
              {educationItems.map((edu, idx) => (
                <div key={idx} className="relative glass-dark p-6 rounded-2xl ml-0 lg:ml-12">
                  {/* Timeline dot */}
                  <div className="absolute -left-3 top-8 w-6 h-6 rounded-full bg-gradient-to-r from-primary to-secondary hidden lg:block"></div>
                  
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <FaGraduationCap className="text-primary" />
                        {edu.degree}
                      </h3>
                      <p className="text-gray-300 mt-1 flex items-center gap-2">
                        <FaMapMarkerAlt className="text-gray-500" />
                        {edu.institution}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-primary">
                      <FaCalendarAlt />
                      <span className="font-medium">{edu.period}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-400 mb-4">{edu.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {edu.highlights.map((highlight, hIdx) => (
                      <span key={hIdx} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Certifications Sidebar */}
          <div>
            <div className="glass-dark p-6 rounded-2xl sticky top-24">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <FaCertificate className="text-primary" />
                Certifications
              </h3>
              
              <div className="space-y-6">
                {certifications.map((cert, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-dark-100 border border-gray-800 hover:border-primary/30 transition-colors duration-300">
                    <h4 className="font-bold text-white mb-1">{cert.name}</h4>
                    <div className="flex justify-between items-center">
                      <p className="text-gray-400 text-sm">{cert.issuer}</p>
                      <span className="text-primary text-sm font-medium">{cert.year}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 p-4 rounded-lg bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
                <h4 className="font-bold text-white mb-2">Currently Learning</h4>
                <p className="text-gray-300 text-sm">
                  Advanced React patterns, Next.js, TypeScript, and cloud deployment with AWS.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;