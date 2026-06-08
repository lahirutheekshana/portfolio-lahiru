import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Simple scrollspy using IntersectionObserver
  useEffect(() => {
    const ids = navItems.map(i => i.href.replace('#', ''));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveId(`#${entry.target.id}`);
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0.1 });

    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (href) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'backdrop-blur bg-white/40 shadow-sm py-3 text-gray-900' : 'bg-transparent py-5 text-white'}`}>
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3" onClick={() => handleLinkClick('#home')}>
            <div className="w-9 h-9 rounded-md bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="font-bold text-white">LT</span>
            </div>
            <span className="font-semibold text-lg">Lahiru Theekshana</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navItems.map(item => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={(e) => { e.preventDefault(); handleLinkClick(item.href); }}
                    className={`relative font-medium transition-colors duration-200 ${activeId === item.href ? 'text-primary' : 'text-white hover:text-primary'}`}
                  >
                    {item.name}
                    <span className={`block h-0.5 bg-primary absolute left-0 right-0 -bottom-2 transition-all ${activeId === item.href ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'}`}/>
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="/resume.pdf"
              className="ml-4 inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-md shadow-sm hover:shadow-md transition-shadow"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-2xl"
            aria-label="Toggle menu"
            aria-controls="mobile-menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile menu */}
        <div id="mobile-menu" className={`md:hidden mt-3 ${isOpen ? 'block animate-slide-up' : 'hidden'}`}>
          <ul className="flex flex-col gap-3">
            {navItems.map(item => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); handleLinkClick(item.href); }}
                  className={`block py-2 px-3 rounded-md ${activeId === item.href ? 'bg-primary/10 text-primary' : 'text-white hover:bg-white/10'}`}
                >
                  {item.name}
                </a>
              </li>
            ))}
            <li>
              <a href="/resume.pdf" className="block mt-2 py-2 px-3 bg-primary text-white rounded-md text-center" target="_blank" rel="noreferrer">Resume</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}