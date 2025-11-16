import { Menu, X, Github, Linkedin, Mail, ExternalLink, Award, Code, Briefcase, GraduationCap, ChevronDown } from 'lucide-react';

// Hero Section Component
const Home = ({ scrollToSection }) => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold">
            Hi, I'm <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">Anushka Rajput</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300">Full Stack Developer & Creative Technologist</p>
          <p className="text-gray-400">Building exceptional digital experiences with modern technologies</p>
          <div className="flex gap-4">
            <button onClick={() => scrollToSection('projects')} className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full hover:shadow-lg hover:shadow-purple-500/50 transition-all">
              View Projects
            </button>
            <button onClick={() => scrollToSection('about')} className="px-8 py-3 border border-purple-400 rounded-full hover:bg-purple-900/30 transition-all">
              About Me
            </button>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full animate-pulse"></div>
            <div className="absolute inset-2 bg-slate-900 rounded-full flex items-center justify-center text-6xl">
              <img src="src\assets\profile5.jpg" alt="" className="absolute inset-0.4 bg-slate-900 rounded-full flex items-center justify-center text-6xl"/>
            </div>
          </div>
        </div>  
      </div>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown size={32} className="text-purple-400" />
      </div>
    </section>
  );
};

export default Home;