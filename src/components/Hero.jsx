import { motion } from "framer-motion"

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="pt-32 pb-24 bg-gradient-to-r from-blue-800 to-indigo-600 text-white text-center"
    >
      <h1 className="text-4xl font-bold">Siva Balaji</h1>

      <p className="mt-4 text-lg font-medium">
        Python Backend & Payment Integration Fresher
      </p>

      <p className="mt-4 max-w-xl mx-auto text-sm opacity-90">
        Building and testing secure payment workflows using Python,
        REST APIs, sandbox environments, and transaction verification.
      </p>

      <div className="mt-8 flex justify-center gap-4">
        <a
          href="#projects"
          className="bg-white text-purple-700 px-6 py-2 rounded font-medium hover:scale-105 transition"
        >
          View Projects
        </a>

        <a
          href="/resume.pdf"
          download
          className="border border-white px-6 py-2 rounded hover:bg-white hover:text-purple-700 transition"
        >
          Download Resume
        </a>
      </div>
    </motion.section>
  )
}
