import React from 'react';
import { FaGithub, FaLinkedin, FaArrowRight } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';

const Hero = () => {
  return (
    <section id="home" className="section-padding pt-32 md:pt-40">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-slide-up">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-dark-200/50 border border-gray-800 mb-6">
              <div className="w-2 h-2 rounded-full bg-primary mr-2 animate-pulse"></div>
              <span className="text-sm text-gray-400">Available for opportunities</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Hi, I'm <span className="gradient-text">Lahiru Theekshana</span>
            </h1>
            
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-300 mb-6">
              Software Engineering Student | React Developer
            </h2>
            
            <p className="text-gray-400 text-lg mb-8 max-w-2xl">
              Passionate about building modern, responsive web applications with cutting-edge 
              technologies. Currently pursuing a Diploma in Software Engineering at NIBM, 
              focusing on full-stack development and user-centered design.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-12">
              <a href="#projects" className="btn-primary flex items-center gap-2">
                View Projects <FaArrowRight />
              </a>
              <a href="#contact" className="btn-secondary">
                Contact Me
              </a>
            </div>
            
            <div className="flex items-center gap-6">
              <a href="https://github.com/lahirutheekshana" target="_blank" rel="noopener noreferrer" 
                 className="text-gray-400 hover:text-primary text-2xl transition-colors duration-300">
                <FaGithub />
              </a>
              <a href="#contact" 
                 className="text-gray-400 hover:text-primary text-2xl transition-colors duration-300">
                <HiOutlineMail />
              </a>
              <a href="#" 
                 className="text-gray-400 hover:text-primary text-2xl transition-colors duration-300">
                <FaLinkedin />
              </a>
            </div>
          </div>
          
          {/* Right Content - Profile Avatar */}
          <div className="relative hidden lg:flex items-center justify-center">
            <div className="relative w-full h-96 flex items-center justify-center">
              {/* Decorative floating blobs */}
              <div className="absolute -top-8 -left-8 w-50 h-50 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 filter blur-3xl animate-float" aria-hidden="true"></div>
              <div className="absolute -bottom-8 -right-8 w-56 h-56 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 filter blur-3xl animate-float" style={{ animationDelay: '2s' }} aria-hidden="true"></div>

              {/* Profile image */}
              <img
                src="/profile.jpg"
                alt="Lahiru Theekshana"
                className="relative w-56 h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 rounded-full object-cover border-4 border-white/10 shadow-2xl transform transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;