import { Menu, X, Github, Linkedin, Mail, ExternalLink, Award, Code, Briefcase, GraduationCap, ChevronDown } from 'lucide-react';

//Footer Component
const Footer = () => {
  return (
    <footer className="bg-slate-900/50 backdrop-blur-sm py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold mb-4">Let's Connect</h3>
          <p className="text-gray-400 mb-6">Feel free to reach out for collaborations or just a friendly chat</p>
          <div className="flex justify-center gap-6 mb-6">
            <a href="mailto:anushkarajput1110@gmail.com" className="hover:text-purple-400 transition-colors">
              <Mail size={24} />
            </a>
            <a href="https://github.com/anushkarajput11" className="hover:text-purple-400 transition-colors">
              <Github size={24} />
            </a>
            <a href="https://linkedin.com/in/anushka-rajput-94418628a" className="hover:text-purple-400 transition-colors">
              <Linkedin size={24} />
            </a>
          </div>
        </div>
        <div className="text-center text-gray-500 text-sm border-t border-slate-800 pt-6">
          <p>© 2025 Anushka Rajput. All rights reserved.</p>
          <p>This portfolio was developed as part of the Suvidha Foundation International Skill Development Internship.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;