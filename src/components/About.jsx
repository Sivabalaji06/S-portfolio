import { motion } from "framer-motion"

export default function About() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="max-w-5xl mx-auto px-6 py-20"
    >
      <h2 className="text-2xl font-bold mb-4">About Me</h2>
      <p className="text-gray-700 leading-relaxed">
        Enthusiastic software engineering fresher with hands-on experience in building and testing  payment workflows using Python and REST APIs. Skilled in transaction verification, API response validation, and database reconciliation through sandbox-based projects. Strong problem-solving ability with practical exposure to debugging, failure analysis, and end-to-end API testing.
      </p>
    </motion.section>
  )
}
