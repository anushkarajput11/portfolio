import { Menu, X, Github, Linkedin, Mail, ExternalLink, Award, Code, Briefcase, GraduationCap, ChevronDown } from 'lucide-react';

// Certifications Section Component
const Certifications = () => {
  const certifications = [
    { name: 'Alibaba Cloud Certification', issuer: 'Alibaba', year: '2024', details: 'Professional certification demonstrating expertise in cloud' },
    { name: 'Fundamentals of Cryptoraphy', issuer: 'Infosys Sringboard', year: '2023', details: 'Basics of cyber security, network security, and cryptography.' },
    { name: 'Information Security Awareness', issuer: 'Fortinet', year: '2023', details: 'Knowlegde of cyber security and methods to stay secure.' },
    { name: 'Career Essentials in Cyber Security', issuer: 'Microsoft and LinkeIn', year: '2023', details: 'Comprehensive knowledge of fields in cyber securtiy.' },
    { name: 'Mobile Application Development', issuer: 'AITR-ACM', year: '2023', details: 'Flutter basics and essentials for mobile application development.' }
  ];

  return (
    <section id="certifications" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">Certifications</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <div key={idx} className="group relative bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl hover:bg-slate-700/50 transition-all cursor-pointer">
              <Award className="text-purple-400 mb-4" size={32} />
              <h3 className="text-xl font-semibold mb-2">{cert.name}</h3>
              <p className="text-gray-400 text-sm mb-1">{cert.issuer}</p>
              <p className="text-purple-400 text-sm">{cert.year}</p>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-6">
                <p className="text-white text-center text-sm">{cert.details}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;