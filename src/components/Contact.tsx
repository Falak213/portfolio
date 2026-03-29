import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Linkedin, Github, Send } from 'lucide-react';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
     value: 'shaikhfalak430@gmail.com',
href: 'https://mail.google.com/mail/?view=cm&fs=1&to=shaikhfalak430@gmail.com',
      gradient: 'from-purple-400 to-pink-400',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'falakshaikh',
     href: 'https://www.linkedin.com/in/falak-s-137275336',
      gradient: 'from-blue-400 to-cyan-400',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'falakshaikh',
      href: 'https://github.com/Falak213',
      gradient: 'from-gray-600 to-gray-800',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-pastel-cream via-pastel-peach to-pastel-rose">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Let's Connect
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full mb-6" />
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactMethods.map((method, index) => (
            <motion.a
              key={method.label}
              href={method.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
                <div className={`bg-gradient-to-r ${method.gradient} w-16 h-16 rounded-2xl flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform`}>
                  <method.icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2 text-center">
                  {method.label}
                </h3>
                <p className="text-gray-600 text-center text-sm">
                  {method.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <motion.a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=shaikhfalak430@gmail.com"
target="_blank"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow"
          >
            <Send size={20} />
            Send me a message
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600">
            Built with React & Tailwind CSS
          </p>
          <p className="text-gray-500 text-sm mt-2">
            © 2024 Falak Shaikh. All rights reserved.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
