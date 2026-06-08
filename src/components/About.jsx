import React from 'react';
import { FaGraduationCap, FaCode, FaLightbulb } from 'react-icons/fa';

const About = () => {
  return (
    <section id="about" className="section-padding bg-dark-200/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Passionate software engineering student with a focus on modern web development
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Summary */}
          <div className="space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm a dedicated Software Engineering student at NIBM with a strong passion for 
              creating efficient, scalable, and user-friendly web applications. My journey in 
              technology began with a curiosity about how things work, which evolved into a 
              deep interest in software development.
            </p>
            
            <p className="text-gray-300 text-lg leading-relaxed">
              Currently, I'm focused on mastering the MERN stack (MongoDB, Express, React, Node.js) 
              and exploring modern web technologies. I enjoy turning complex problems into simple, 
              beautiful, and intuitive solutions.
            </p>
            
            <div className="glass-dark p-6 rounded-xl">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <FaGraduationCap className="text-primary" />
                Education
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-semibold text-white">Diploma in Software Engineering</h4>
                    <p className="text-gray-400">National Institute of Business Management (NIBM)</p>
                  </div>
                  <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm">Current</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Interests & Goals */}
          <div className="space-y-8">
            <div className="glass-dark p-6 rounded-xl">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <FaCode className="text-primary" />
                Development Interests
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: 'Frontend Development', color: 'from-blue-500 to-cyan-500' },
                  { name: 'React Ecosystem', color: 'from-purple-500 to-pink-500' },
                  { name: 'Full-Stack Apps', color: 'from-green-500 to-emerald-500' },
                  { name: 'UI/UX Design', color: 'from-orange-500 to-red-500' },
                ].map((interest, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-dark-100 border border-gray-800 hover:border-primary/50 transition-colors duration-300">
                    <div className={`w-10 h-1 rounded-full mb-3 bg-gradient-to-r ${interest.color}`}></div>
                    <p className="font-medium text-white">{interest.name}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="glass-dark p-6 rounded-xl">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <FaLightbulb className="text-primary" />
                Career Goal
              </h3>
              <p className="text-gray-300">
                To become a professional software engineer who contributes to innovative projects, 
                continuously learns new technologies, and creates impactful digital solutions that 
                improve people's lives.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;