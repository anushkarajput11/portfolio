import { Menu, X, Github, Linkedin, Mail, ExternalLink, Award, Code, Briefcase, GraduationCap, ChevronDown } from 'lucide-react';

// Achievements Section Component
const Achievements = () => {
  const achievements = [
    { title: 'Leader', description: 'Organised multiple national events as Leader at college E-Cell.', image: '💻' },
    { title: 'Advisor', description: 'Lead and guided the new leading team at E-Cell.', image: '👥' },
    { title: 'Anchor', description: 'Anchored at International Conference and various events.', image: '🎤' },
    { title: 'SIH 2024,2025', description: 'Cleared Internal Round as team leader.', image: '🏆' }
  ];

  return (
    <section id="achievements" className="py-20 px-4 bg-slate-800/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">Achievements</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {achievements.map((achievement, idx) => (
            <div key={idx} className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl text-center hover:transform hover:scale-105 transition-all">
              <div className="text-5xl mb-4">{achievement.image}</div>
              <h3 className="text-lg font-semibold mb-2">{achievement.title}</h3>
              <p className="text-gray-400 text-sm">{achievement.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;