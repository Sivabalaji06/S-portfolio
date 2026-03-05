import "./index.css";

function App() {
  return (
    <div className="container">

      <header className="header">
  <h1>SIVA BALAJI</h1>

  <p>
    Bangalore, India | 9600395073 |{" "}
    <a
      href="https://mail.google.com/mail/?view=cm&fs=1&to=siva06balaji@gmail.com"
      target="_blank"
      rel="noopener noreferrer"
    >
      siva06balaji@gmail.com
    </a>
  </p>
</header>

      <section>
        <h2>SUMMARY</h2>
        <p>
          Software Engineering Graduate specializing in AI-automation and systems monitoring.
          Built and deployed an AI-Ops pipeline using Python and Zapier to transform
          unstructured data into business insights. Developed a Linux-based network monitor
          for real-time latency tracking and engineered advanced Excel/Sheets dashboards for
          executive reporting. Focused on scalable, high-efficiency software solutions.
        </p>
      </section>

      <section>
        <h2>TECHNICAL SKILLS</h2>
        <ul>
          <li>Workflow Automation – Zapier</li>
          <li>Basic Scripting – Python</li>
          <li>Advanced Microsoft Excel (Pivot Tables, VLOOKUP/XLOOKUP, IF, Dashboards)</li>
          <li>Google Sheets Automation</li>
          <li>SaaS Tools & Cloud-Based Platforms</li>
          <li>AI Prompt Engineering (Design, Testing & Optimization)</li>
        </ul>
      </section>

      <section>
        <h2>SOFT SKILLS</h2>
        <ul>
          <li>Analytical & Problem-Solving</li>
          <li>Data Accuracy & Attention to Detail</li>
          <li>Effective Communication Skills</li>
          <li>Automation Process Optimization</li>
          <li>Workflow Improvement & Innovation</li>
          <li>Self-Motivated & Quick Learner</li>
        </ul>
      </section>

      <section>
        <h2>PROJECTS</h2>

        <div className="project">
          <h3>AI-Ops Revenue Intelligence System</h3>

          <p>
            <b>The Challenge:</b> Automated the manual triage of high-volume sales and support inboxes
            to prevent lead leakage.
          </p>

          <p>
            <b>The Solution:</b> Built an end-to-end pipeline using Zapier and Python that intercepts
            incoming emails and performs real-time sentiment and financial analysis.
          </p>

          <p>
            <b>The Tech:</b> Engineered custom AI prompts to extract Urgency Scores (1-10)
            and Potential Revenue from unstructured text.
          </p>

          <p>
            <b>The Output:</b> Developed a live Google Sheets & Excel dashboard using Pivot Tables
            and conditional logic to visualize "Revenue at Risk" and response latency.
          </p>

          <a
            href="https://docs.google.com/spreadsheets/d/13AXgNR-rA6Dm2U-ZYeFlrjE4QheLEfpvycraa8ivo5I"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Live Dashboard
          </a>
        </div>

        <div className="project">
          <h3>"The Guardian" – Python Network Latency Monitor</h3>

          <p>
            <b>The Challenge:</b> Created a persistent monitoring layer for local/cloud nodes
            to ensure 99.9% uptime and identify silent network degradation.
          </p>

          <p>
            <b>The Solution:</b> Developed a Python-based service deployed on Ubuntu Linux
            that utilizes asynchronous pinging and packet-loss logic to monitor node health.
          </p>

          <p>
            <b>The Tech:</b> Implemented Python logging libraries to record latency spikes
            and utilized cron jobs for continuous uptime.
          </p>

          <p>
            <b>The Impact:</b> Enabled proactive fault detection allowing a 30% faster
            response to network outages by alerting via terminal/log triggers before failure.
          </p>
        </div>
      </section>

      <section>
        <h2>EDUCATION</h2>
        <p>
          Bachelor of Technology (Artificial Intelligence and Data Science)
          <br />
          Sep 2021 – Sep 2025
          <br />
          CGPA: 7.5 / 10
        </p>
      </section>

      <footer>
        <p>© 2026 Siva Balaji</p>
      </footer>

    </div>
  );
}

export default App;