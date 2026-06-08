import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Contact = () => {
  const socialLinks = [
    { icon: <FaGithub />, link: 'https://github.com/lahirutheekshana', label: 'GitHub' },
    { icon: <FaLinkedin />, link: 'https://linkedin.com/in/lahiru-theekshana', label: 'LinkedIn' },
    { icon: <FaTwitter />, link: '#', label: 'Twitter' },
  ];

  return (
    <section id="contact" className="container mx-auto px-6 md:px-12 lg:px-24 py-16">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">Contact</h2>
        <p className="text-gray-400 mb-6">I'm open to freelance work, collaboration, or answering any questions — feel free to reach out.</p>

        <a
          href="mailto:lahiru@example.com"
          className="inline-block bg-primary text-white px-6 py-3 rounded-md shadow-sm hover:shadow-md transition-shadow"
        >
          Email Me
        </a>

        <div className="mt-8 flex justify-center gap-4">
          {socialLinks.map((social, idx) => (
            <a
              key={idx}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-dark-100 border border-gray-800 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary hover:scale-110 transition-all duration-300"
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;