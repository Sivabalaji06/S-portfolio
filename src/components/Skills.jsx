import { motion } from "framer-motion"

const skills = [
  "Python (API Integration)",
  "REST APIs",
  "Payment Workflow Testing",
  "SQL (Transaction Verification)",
  "Postman",
  "Git & GitHub",
]

export default function Skills() {
  return (
    <section id="skills" className="bg-white py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-2xl font-bold mb-8">Skills</h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-gray-100 p-4 rounded shadow-sm hover:shadow-md hover:scale-105 transition text-sm font-medium"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
