import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects = [
    {
      title: 'SimpleAccounts',
      description: 'Full-stack accounting application with comprehensive financial management features and modern UI/UX.',
      techStack: ['React', 'Spring Boot', 'PostgreSQL', 'REST API'],
      features: [
        'REST API integration',
        '30% improved data efficiency',
        'Dark/Light theme implementation',
      ],
      gradient: 'from-purple-400 to-pink-400',
    },
    {
      title: 'Cold Mailer',
      description: 'Automated bulk email sender with follow-up automation and comprehensive tracking system.',
      techStack: ['Node.js', 'TypeScript', 'Nodemailer', 'Google API'],
      features: [
        'Bulk email from Excel',
        'Follow-up automation',
        'Email tracking system',
      ],
      gradient: 'from-blue-400 to-cyan-400',
    },
    {
      title: 'Event Logger Dashboard',
      description: 'Interactive dashboard UI with real-time data visualization and seamless API integration.',
      techStack: ['React', 'Ant Design', 'API Integration'],
      features: [
        'API integration',
        'Clean UI design',
        'Real-time data handling',
      ],
      gradient: 'from-green-400 to-emerald-400',
    },
    {
      title: 'Food QA',
      description: 'AI-powered desktop solution designed to ensure consistent food quality across multiple hotel establishments.',
      techStack: ['ElectronJS', 'Node.js', 'TypeScript', 'OpenAI'],
      features: [
        'Real-time food quality monitoring',
'Centralized quality insights for hotel owners',
'Standardized evaluation across branches',
'AI-assisted quality analysis and reporting',
      ],
      gradient: 'from-purple-400 to-pink-400',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-pastel-mint via-pastel-blue to-pastel-lavender">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="bg-white/70 backdrop-blur-lg rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className={`h-2 bg-gradient-to-r ${project.gradient}`} />

                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Key Features:</h4>
                    <ul className="space-y-1">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-start">
                          <span className="text-purple-600 mr-2">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 text-sm font-medium rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
