'use client'

import { motion } from 'framer-motion'

import { skillCategories } from '@/lib/skills'

export default function Skills() {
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
        <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-foreground mb-12">
          Skills & Technologies
        </motion.h1>

        <p className="mb-10 max-w-2xl text-xl">
          I build backend services and deploy them with Docker. I’m learning AWS by exploring how Smart Habit could use Amazon SQS to queue work and CloudWatch to track delays.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="p-6 bg-card border border-border rounded-xl transition-all"
            >
              <h2 className="text-xl font-bold text-foreground mb-4">{category.title}</h2>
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
