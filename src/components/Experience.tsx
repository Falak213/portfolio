import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Calendar } from 'lucide-react';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const highlights = [
    'Built scalable applications using React and Spring Boot',
    'Improved UI/UX using Ant Design (15% increase in engagement)',
    'Integrated ZATCA services for compliance',
    'Implemented Dark/Light theme functionality',
  ];
  const highlights2 = [
    'Subject Expert: Delivering specialized lectures on Cloud Computing and Computer Networking',

'Curriculum Design: Bridging theoretical networking with modern cloud and distributed infrastructure',

'Student Mentorship: Guiding projects on integrating Full Stack Development within Blockchain ecosystems',

'Technical Leadership: Translating industry-standard DevOps and networking protocols into academic modules'
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-pastel-peach via-white to-pastel-rose">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="bg-white/70 backdrop-blur-lg rounded-3xl p-8 sm:p-12 shadow-xl">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Briefcase className="text-purple-600" size={32} />
              </div>

              <div className="flex-1">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
                  Java Full Stack Developer
                </h3>
                <p className="text-lg text-purple-600 font-semibold mb-4">
                  Data Innovation Technologies
                </p>

                <div className="flex items-center gap-2 text-gray-600 mb-6">
                  <Calendar size={18} />
                  <span>Nov 2023 - July 2025</span>
                </div>

                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-700">Key Achievements:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {highlights.map((highlight, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                        className="flex items-start gap-3 bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl"
                      >
                        <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0" />
                        <p className="text-gray-700">{highlight}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
         <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="bg-white/70 backdrop-blur-lg rounded-3xl p-8 sm:p-12 shadow-xl">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Briefcase className="text-purple-600" size={32} />
              </div>

              <div className="flex-1">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
                  Computer Science Lecturer 
                </h3>
                <p className="text-lg text-purple-600 font-semibold mb-4">
                  Savitribai Phule Pune University 
                </p>

                <div className="flex items-center gap-2 text-gray-600 mb-6">
                  <Calendar size={18} />
                  <span>Current Position</span>
                </div>

                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-700">Key Achievements:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {highlights2.map((highlights2, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                        className="flex items-start gap-3 bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl"
                      >
                        <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 flex-shrink-0" />
                        <p className="text-gray-700">{highlights2}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
