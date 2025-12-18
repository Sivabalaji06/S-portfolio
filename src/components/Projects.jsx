import { motion } from "framer-motion"

export default function Projects() {
  return (
    <section id="projects" className="bg-gray-100 py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-2xl font-bold mb-10">Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Project 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-6 rounded shadow hover:shadow-lg transition"
          >
            <h3 className="font-bold text-lg mb-3">
              Payment Transaction Status Checker 
            </h3>

            <ul className="list-disc ml-5 text-sm text-gray-700 space-y-2">
              <li>
                Verified payment transaction status by integrating with a sandbox
                payment API using secure hash authentication.
              </li>
              <li>
                Validated API responses, transaction states, and error scenarios
                through structured request/response analysis.
              </li>
              <li>
                Tested and debugged payment verification APIs using Postman,
                ensuring reliable transaction status handling.
              </li>
            </ul>

            <p className="text-xs mt-4 text-gray-500">
              Tools: Python, REST APIs, Postman, SQL
            </p>

            {/* Buttons */}
            {/* Live Demo Button */}
{/* Live Demo Button */}
<div className="mt-5">
  <a
    href="https://payment-status-checker.vercel.app"
    target="_blank"
    rel="noreferrer"
    className="inline-block px-5 py-2 text-sm bg-purple-600 text-white rounded hover:bg-purple-700 transition"
  >
    Live Demo
  </a>
</div>
<p className="text-xs text-gray-500 mt-2">
  Live backend API deployed on Vercel (sandbox environment)
</p>



          </motion.div>

          {/* Project 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-6 rounded shadow hover:shadow-lg transition"
          >
            <h3 className="font-bold text-lg mb-3">
Payment Gateway Integration System            </h3>

            <ul className="list-disc ml-5 text-sm text-gray-700 space-y-2">
              <li>
                Implemented end-to-end payment flow including order creation,
                secure authentication, callback handling, and transaction
                verification.
              </li>
              <li>
                Validated payment requests and responses, transaction logs, and
                failure scenarios across sandbox environments.
              </li>
              <li>
                Performed API testing and debugging using Postman to ensure
                accurate transaction processing and data consistency.
              </li>
            </ul>

            <p className="text-xs mt-4 text-gray-500">
              Tools: Python, REST APIs, Postman, SQL
            </p>

          
          </motion.div>

        </div>
      </div>
    </section>
  )
}
