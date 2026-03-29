import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skills = [
    { name: 'React', category: 'Frontend' },
    { name: 'JavaScript', category: 'Frontend' },
    { name: 'Redux', category: 'Frontend' },
    { name: 'Ant Design', category: 'Frontend' },
    { name: 'Spring Boot', category: 'Backend' },
    { name: 'Java', category: 'Backend' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'MySQL', category: 'Database' },
  ];

  const gradients = [
    'from-purple-400 to-pink-400',
    'from-blue-400 to-cyan-400',
    'from-green-400 to-emerald-400',
    'from-orange-400 to-red-400',
    'from-indigo-400 to-purple-400',
    'from-pink-400 to-rose-400',
    'from-teal-400 to-green-400',
    'from-yellow-400 to-orange-400',
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-pastel-lavender via-pastel-mint to-pastel-blue">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Skills & Technologies
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full" />
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="group cursor-pointer"
            >
              <div className={`bg-gradient-to-r ${gradients[index]} p-[2px] rounded-2xl`}>
                <div className="bg-white/90 backdrop-blur-lg px-6 py-3 rounded-2xl">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-lg font-bold text-gray-800 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-600 group-hover:to-pink-600 transition-all">
                      {skill.name}
                    </span>
                    <span className="text-xs text-gray-500">{skill.category}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-8 shadow-xl inline-block">
            <p className="text-gray-700 text-lg">
              Continuously learning and exploring new technologies to build better solutions
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
