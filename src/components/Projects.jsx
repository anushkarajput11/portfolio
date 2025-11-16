import { Menu, X, Github, Linkedin, Mail, ExternalLink, Award, Code, Briefcase, GraduationCap, ChevronDown } from 'lucide-react';

// Projects Section Component
const Projects = () => {
  const projects = [
    {
      title: 'Digitender',
      description: 'A digital platform that centralizes government tenders from various sectors, providing users with an accessible and comprehensive portal.',
      tech: ['HTML', 'CSS/Bootstrap', 'PHP', 'MySQL'],
      link: '#'
    },
    {
      title: 'HopOn',
      description: 'Traffic Management through Vehicle-pooling. An app that connects trasport seekers to vehicle-poolers.',
      tech: ['React', 'Node.js', 'MongoDB'],
      link: '#'
    },
    {
      title: 'Digital Krishi Officer',
      description: 'AI-based farmer advisory and help system through text, images, and voice based chats in local languages.',
      tech: ['Flutter', 'Python', 'PostgreSQL', 'FastAPI'],
      link: '#'
    }
  ];

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">Featured Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="bg-slate-800/50 backdrop-blur-sm rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-all group">
              <div className="h-48 bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-6xl">
                💼
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-purple-900/50 rounded-full text-xs">{tech}</span>
                  ))}
                </div>
                <a href={project.link} className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors">
                  View Project <ExternalLink size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;