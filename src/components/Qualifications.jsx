import { Menu, X, Github, Linkedin, Mail, ExternalLink, Award, Code, Briefcase, GraduationCap, ChevronDown } from 'lucide-react';

//Qualifications Section Component
const Qualifications = () => {
  const skills = [
    { name: 'React', level: 60 },
    { name: 'JavaScript', level: 70 },
    { name: 'Node.js', level: 70 },
    { name: 'Java', level: 80 },
    { name: 'CSS/Bootstrap', level: 95 },
    { name: 'Git', level: 50 }
  ];

  return (
    <section id="qualifications" className="py-20 px-4 bg-slate-800/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">Skills & Qualifications</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill, idx) => (
            <div key={idx} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{skill.name}</span>
                <span className="text-purple-400">{skill.level}%</span>
              </div>
              <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-600 to-pink-600 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Qualifications;