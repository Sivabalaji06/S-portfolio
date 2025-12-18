import { motion } from "framer-motion"

export default function Contact() {
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-gray-900 text-white py-16 text-center"
    >
      <h2 className="text-2xl font-bold mb-4">Contact</h2>
      <p>Email: sivabalaji@email.com</p>
      <p className="mt-2">GitHub: https://github.com/Sivabalaji06</p>
    </motion.section>
  )
}
