'use client'

import { motion } from 'framer-motion'
import { LiquidBackground } from '@/components/liquid-glass/LiquidBackground'
import { GlassCard } from '@/components/liquid-glass/GlassCard'

export default function HomePage() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      <LiquidBackground />
      
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-6xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center space-y-8"
          >
            {/* Main heading */}
            <div className="space-y-4">
              <motion.h1
                className="text-6xl md:text-8xl font-bold tracking-tight"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
              >
                <span className="text-gradient">MD Mahbub Hasan Shad</span>
              </motion.h1>
              
              <motion.p
                className="text-2xl md:text-3xl text-white/70"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Software Engineer | System Architect | UI/UX Innovator
              </motion.p>
            </div>

            {/* Description */}
            <motion.p
              className="text-lg md:text-xl text-white/60 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Building scalable, secure, and beautiful systems that push the boundaries
              of web engineering. Specializing in production-grade architecture with a
              focus on performance, security, and exceptional user experience.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4 justify-center pt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <GlassCard
                variant="gradient"
                blur="lg"
                glow
                className="px-8 py-4 cursor-pointer"
              >
                <span className="text-lg font-semibold">View Projects</span>
              </GlassCard>
              
              <GlassCard
                variant="bordered"
                blur="md"
                className="px-8 py-4 cursor-pointer"
              >
                <span className="text-lg font-semibold">Contact Me</span>
              </GlassCard>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-6 max-w-3xl mx-auto pt-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              {[
                { label: 'Projects Completed', value: '15+' },
                { label: 'Technologies Mastered', value: '20+' },
                { label: 'Years Experience', value: '3+' },
              ].map((stat, index) => (
                <GlassCard
                  key={index}
                  variant="default"
                  blur="md"
                  className="p-6"
                  interactive={false}
                >
                  <div className="text-3xl font-bold text-gradient mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/60">{stat.label}</div>
                </GlassCard>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-6xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-center">
              <span className="text-gradient">Engineering Philosophy</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <GlassCard variant="gradient" blur="lg" className="p-8 space-y-4">
                <h3 className="text-2xl font-bold text-accent-blue">
                  Architecture First
                </h3>
                <p className="text-white/70 leading-relaxed">
                  I design systems like infrastructure — built to survive growth, scale,
                  and time. Clean architecture over quick hacks. Security over
                  convenience. Performance over unnecessary complexity.
                </p>
              </GlassCard>

              <GlassCard variant="gradient" blur="lg" className="p-8 space-y-4">
                <h3 className="text-2xl font-bold text-accent-purple">
                  Production-Ready Standards
                </h3>
                <p className="text-white/70 leading-relaxed">
                  Every project reflects production-level thinking: comprehensive
                  security measures, scalable database design, proper authentication,
                  and maintainable code architecture.
                </p>
              </GlassCard>

              <GlassCard variant="gradient" blur="lg" className="p-8 space-y-4">
                <h3 className="text-2xl font-bold text-accent-cyan">
                  Premium Experience
                </h3>
                <p className="text-white/70 leading-relaxed">
                  I build interfaces that feel like premium products. Smooth animations,
                  thoughtful interactions, and experimental UI that pushes boundaries
                  while maintaining usability.
                </p>
              </GlassCard>

              <GlassCard variant="gradient" blur="lg" className="p-8 space-y-4">
                <h3 className="text-2xl font-bold text-accent-pink">
                  Deep Understanding
                </h3>
                <p className="text-white/70 leading-relaxed">
                  I don't just use technology — I understand it deeply. From advanced
                  data structures to security best practices, from system design to
                  performance optimization.
                </p>
              </GlassCard>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-6xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <h2 className="text-5xl md:text-6xl font-bold text-center">
              <span className="text-gradient">Technical Expertise</span>
            </h2>

            <div className="space-y-8">
              {[
                {
                  category: 'Frontend',
                  skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Three.js'],
                  color: 'text-accent-blue',
                },
                {
                  category: 'Backend',
                  skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Prisma ORM', 'JWT Auth'],
                  color: 'text-accent-purple',
                },
                {
                  category: 'Security',
                  skills: ['Authentication', 'Rate Limiting', 'Input Validation', 'File Upload Security', 'CSRF Protection'],
                  color: 'text-accent-cyan',
                },
                {
                  category: 'DevOps',
                  skills: ['Vercel', 'Railway', 'CI/CD', 'Docker', 'Environment Management'],
                  color: 'text-accent-pink',
                },
              ].map((category, index) => (
                <GlassCard
                  key={index}
                  variant="bordered"
                  blur="md"
                  className="p-8"
                >
                  <h3 className={`text-2xl font-bold mb-6 ${category.color}`}>
                    {category.category}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-4 py-2 bg-white/5 backdrop-blur-sm rounded-lg text-white/80 border border-white/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-4xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-8"
          >
            <h2 className="text-5xl md:text-6xl font-bold">
              <span className="text-gradient">Let's Build Something</span>
            </h2>

            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Interested in collaborating on production-grade systems? Let's discuss
              your next project.
            </p>

            <GlassCard variant="gradient" blur="lg" glow className="p-8 max-w-md mx-auto space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-3 text-white/80">
                  <span>Email:</span>
                  <span className="text-accent-blue">m.saad.bd.71@gmail.com</span>
                </div>
                <div className="flex items-center justify-center gap-3 text-white/80">
                  <span>GitHub:</span>
                  <a
                    href="https://github.com/MahbubHS"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-purple hover:underline"
                  >
                    @MahbubHS
                  </a>
                </div>
                <div className="flex items-center justify-center gap-3 text-white/80">
                  <span>LinkedIn:</span>
                  <a
                    href="https://linkedin.com/in/xMahbubHS"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-cyan hover:underline"
                  >
                    @xMahbubHS
                  </a>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
