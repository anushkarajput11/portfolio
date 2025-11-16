import { Menu, X, Github, Linkedin, Mail, ExternalLink, Award, Code, Briefcase, GraduationCap, ChevronDown } from 'lucide-react';

// About Section Component
const About = () => {
  return (
    <section id="about" className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">About Me</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl hover:transform hover:scale-105 transition-all">
            <div className="text-purple-400 mb-4"><Briefcase size={40} /></div>
            <h3 className="text-xl font-semibold mb-4">Background</h3>
            <p className="text-gray-400">1+ years of experience in web development, specializing in creating scalable and user-friendly applications. Passionate about clean code and modern design.</p>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl hover:transform hover:scale-105 transition-all">
            <div className="text-pink-400 mb-4"><GraduationCap size={40} /></div>
            <h3 className="text-xl font-semibold mb-4">Education</h3>
            <p className="text-gray-400">Bachelor's in Computer Science (Cyber Security) <br></br>Acropolis Institute of Technology and Research (2026) <br />Current CGPA: 6.7</p>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl hover:transform hover:scale-105 transition-all">
            <div className="text-blue-400 mb-4"><Code size={40} /></div>
            <h3 className="text-xl font-semibold mb-4">Personal</h3>
            <p className="text-gray-400">When not making projects, I enjoy solving Leetcode problems and building personal projects. Based in Indore, M.P., India.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;