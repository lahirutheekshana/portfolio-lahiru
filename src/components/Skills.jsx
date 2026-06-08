import React from 'react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt } from 'react-icons/fa';
import { SiTailwindcss, SiBootstrap, SiExpress, SiPhp, SiMysql, SiPostman } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc'; // Correct import for VS Code icon

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: '💻',
      skills: [
        { name: 'HTML', icon: <FaHtml5 className="text-orange-500" />, level: 90 },
        { name: 'CSS', icon: <FaCss3Alt className="text-blue-500" />, level: 85 },
        { name: 'JavaScript', icon: <FaJs className="text-yellow-500" />, level: 80 },
        { name: 'React', icon: <FaReact className="text-cyan-500" />, level: 85 },
        { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-teal-500" />, level: 90 },
        { name: 'Bootstrap', icon: <SiBootstrap className="text-purple-500" />, level: 80 },
      ]
    },
    {
      title: 'Backend',
      icon: '⚙️',
      skills: [
        { name: 'Node.js', icon: <FaNodeJs className="text-green-500" />, level: 75 },
        { name: 'Express.js', icon: <SiExpress className="text-gray-300" />, level: 70 },
        { name: 'PHP', icon: <SiPhp className="text-indigo-500" />, level: 70 },
        { name: 'MySQL', icon: <SiMysql className="text-blue-400" />, level: 75 },
      ]
    },
    {
      title: 'Tools & Technologies',
      icon: '🛠️',
      skills: [
        { name: 'Git & GitHub', icon: <FaGitAlt className="text-red-500" />, level: 85 },
        { name: 'VS Code', icon: <VscVscode className="text-blue-500" />, level: 90 }, // Fixed
        { name: 'Postman', icon: <SiPostman className="text-orange-500" />, level: 80 },
      ]
    },
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">
            Technologies and tools I work with to bring ideas to life
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="glass-dark p-6 rounded-2xl card-hover">
              <div className="flex items-center gap-3 mb-6">
                <div className="text-2xl">{category.icon}</div>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="text-xl">{skill.icon}</div>
                        <span className="font-medium text-gray-200">{skill.name}</span>
                      </div>
                      <span className="text-sm text-gray-400">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;