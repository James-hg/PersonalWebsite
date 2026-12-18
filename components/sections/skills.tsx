'use client'

import { motion } from 'framer-motion'

export default function Skills() {
  const skillCategories = [
    {
      title: 'Backend',
      skills: ['Python', 'Java', 'FastAPI', 'Spring Boot', 'Pydantic', 'SQLAlchemy', 'REST APIs', 'JWT/OAuth2'],
    },
    {
      title: 'Frontend',
      skills: ['React', 'TypeScript', 'Next.js', 'Vite', 'Tailwind CSS', 'CSS', 'JavaFX', 'FXML'],
    },
    {
      title: 'DevOps & Tools',
      skills: ['Docker', 'Docker Compose', 'Nginx', 'Maven', 'npm', 'Vercel', 'Git', 'Webpack'],
    },
    {
      title: 'Databases & Data',
      skills: ['PostgreSQL', 'SQLite', 'SQL', 'Drizzle ORM', 'Supabase', 'Database Design', 'Performance Analysis'],
    },
    {
      title: 'AI & Cloud APIs',
      skills: ['Google Gemini API', 'Google Cloud TTS', 'Google Auth', 'Google Cloud Monitoring'],
    },
    {
      title: 'Systems & Testing',
      skills: ['C++', 'Assembly', 'Makefile', 'Valgrind', 'Jest', 'Vitest', 'React Testing Library', 'JaCoCo'],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="min-h-screen flex items-center py-20 px-6">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-5xl mx-auto w-full"
      >
        <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-foreground mb-12">
          Skills & Technologies
        </motion.h2>

        <p className="mb-10 max-w-2xl text-xl">
          I’m currently learning AWS. I’m interested in how cloud services handle deployment, networking and monitoring for backend applications.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="p-6 bg-card border border-border rounded-xl transition-all"
            >
              <h3 className="text-xl font-bold text-foreground mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.1, boxShadow: '0 5px 15px rgba(56, 43, 30, 0.2)' }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </motion.div>
    </section>
  )
}
