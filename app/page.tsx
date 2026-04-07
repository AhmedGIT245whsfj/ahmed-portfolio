export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#0f274d_0%,_#020817_35%,_#000000_100%)] text-white">
      <div className="mx-auto max-w-6xl px-6 py-10 md:px-10 md:py-14">
        <section className="mb-20 grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
              DevOps • Cloud • Cybersecurity
            </p>

            <h1 className="mb-6 text-5xl font-extrabold leading-tight md:text-7xl">
              Ahmed
              <br />
              Mohamed
              <br />
              Abou Elregal
            </h1>

            <h2 className="mb-6 text-2xl font-semibold text-blue-400 md:text-3xl">
              DevOps &amp; Cloud Engineer
            </h2>

            <p className="mb-8 max-w-2xl text-lg leading-8 text-slate-300">
              I am a DevOps &amp; Cloud Engineer with 2 years of experience as an IT System
              Administrator. I specialize in cloud infrastructure, automation,
              cybersecurity, and building secure, scalable systems.
            </p>

            <div className="mb-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-xl bg-blue-600 px-6 py-3 font-medium transition hover:bg-blue-500"
              >
                View Projects
              </a>

              <a
                href="https://github.com/AhmedGIT245whsfj"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-500 px-6 py-3 font-medium transition hover:border-white hover:bg-white/5"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/ahmed-mohamed-1561243ab"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-500 px-6 py-3 font-medium transition hover:border-white hover:bg-white/5"
              >
                LinkedIn
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                <div className="text-3xl font-bold text-cyan-300">2+</div>
                <div className="mt-1 text-sm text-slate-300">Years Experience</div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                <div className="text-3xl font-bold text-cyan-300">1+</div>
                <div className="mt-1 text-sm text-slate-300">Featured Project</div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                <div className="text-3xl font-bold text-cyan-300">10+</div>
                <div className="mt-1 text-sm text-slate-300">Core Tools</div>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-800 bg-slate-900/50 p-8 shadow-2xl">
            <div className="flex flex-col items-center text-center">
              <div className="mb-6 h-72 w-72 overflow-hidden rounded-full border border-slate-700 bg-slate-950 shadow-[0_0_80px_rgba(59,130,246,0.18)]">
                <img
                  src="/myphoto.jpeg"
                  alt="Ahmed Mohamed"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <h3 className="text-3xl font-bold">Ahmed Mohamed</h3>
              <p className="mt-2 text-lg text-slate-300">DevOps &amp; Cloud Engineer</p>

              <div className="mt-8 w-full rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-left">
                <p className="mb-2 text-sm text-slate-400">Focus Areas</p>
                <p className="text-lg font-semibold leading-8">
                  Cloud Infrastructure, Automation, Deployment, Security
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-20">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
            Experience
          </p>
          <h2 className="mb-8 text-4xl font-bold">Professional Background</h2>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8">
            <h3 className="text-2xl font-bold">IT System Administrator</h3>
            <p className="mt-2 text-slate-400">2 Years Experience</p>

            <ul className="mt-6 grid gap-3 text-slate-300 md:grid-cols-2">
              <li>• Managed and maintained IT infrastructure and servers</li>
              <li>• Administered Linux and Windows environments</li>
              <li>• Supported networking, troubleshooting, and endpoint stability</li>
              <li>• Worked with VMware ESXi virtualization environments</li>
              <li>• Applied security best practices and system hardening</li>
              <li>• Monitored systems and improved operational reliability</li>
            </ul>
          </div>
        </section>

        <section className="mb-20">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
            Skills
          </p>
          <h2 className="mb-8 text-4xl font-bold">Core Technical Stack</h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-7">
              <h3 className="mb-4 text-2xl font-bold">DevOps &amp; Cloud</h3>
              <div className="flex flex-wrap gap-3 text-sm">
                {["AWS", "Terraform", "Docker", "Kubernetes", "GitHub Actions", "Ansible", "CloudWatch"].map((item) => (
                  <span key={item} className="rounded-full border border-slate-700 bg-slate-800/80 px-4 py-2 text-slate-200">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-7">
              <h3 className="mb-4 text-2xl font-bold">System &amp; Networking</h3>
              <div className="flex flex-wrap gap-3 text-sm">
                {["Linux", "Bash", "CCNA", "MCSA", "VMware ESXi", "Networking", "System Administration"].map((item) => (
                  <span key={item} className="rounded-full border border-slate-700 bg-slate-800/80 px-4 py-2 text-slate-200">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-7">
              <h3 className="mb-4 text-2xl font-bold">Security</h3>
              <div className="flex flex-wrap gap-3 text-sm">
                {["CEH", "OWASP Top 10", "CyberOps", "Sophos", "Network Security"].map((item) => (
                  <span key={item} className="rounded-full border border-slate-700 bg-slate-800/80 px-4 py-2 text-slate-200">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-7">
              <h3 className="mb-4 text-2xl font-bold">Programming &amp; Web</h3>
              <div className="flex flex-wrap gap-3 text-sm">
                {["Python", "HTML", "CSS", "JavaScript", "PHP", "SQL", "YAML"].map((item) => (
                  <span key={item} className="rounded-full border border-slate-700 bg-slate-800/80 px-4 py-2 text-slate-200">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="mb-20">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
            Projects
          </p>
          <h2 className="mb-8 text-4xl font-bold">Featured Work</h2>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
              Project 01
            </p>
            <h3 className="mb-4 text-3xl font-bold">ITVERSE LMS</h3>
            <p className="mb-6 max-w-3xl text-lg leading-8 text-slate-300">
              A full-stack Learning Management System (LMS) project with a DevOps-focused
              deployment workflow. The project includes Docker-based containerization,
              GitHub Actions CI/CD automation, Kubernetes deployment, and Terraform-ready
              infrastructure structure for scalable cloud environments.
            </p>

            <ul className="mb-6 space-y-2 text-slate-300">
              <li>• Containerized deployment with Docker</li>
              <li>• CI/CD automation using GitHub Actions</li>
              <li>• Kubernetes-ready deployment workflow</li>
              <li>• Infrastructure organization with Terraform</li>
            </ul>

            <div className="mb-6 flex flex-wrap gap-3 text-sm">
              {["Docker", "Kubernetes", "Terraform", "GitHub Actions", "PHP", "MySQL", "AWS"].map((item) => (
                <span key={item} className="rounded-full border border-slate-700 bg-slate-800/80 px-4 py-2 text-slate-200">
                  {item}
                </span>
              ))}
            </div>

            <a
              href="https://github.com/AhmedGIT245whsfj/LMS"
              target="_blank"
              rel="noreferrer"
              className="inline-block text-lg font-semibold text-blue-400 transition hover:text-blue-300"
            >
              View Repository →
            </a>
          </div>
        </section>

        <section className="mb-20">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
            Certifications
          </p>
          <h2 className="mb-8 text-4xl font-bold">Training &amp; Credentials</h2>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              ["AWS Certified Cloud Practitioner", "Foundational AWS cloud knowledge and core services understanding."],
              ["AWS Solutions Architect", "Cloud architecture principles and scalable solution design."],
              ["Certified Ethical Hacker (CEH)", "Security assessment, attack methodologies, and defensive awareness."],
              ["Cisco CCNA Track", "Networking fundamentals, routing, switching, and infrastructure basics."],
            ].map(([title, desc]) => (
              <div key={title} className="rounded-3xl border border-slate-800 bg-slate-900/60 p-7">
                <h3 className="mb-3 text-2xl font-bold">{title}</h3>
                <p className="text-slate-300">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
            Contact
          </p>
          <h2 className="mb-8 text-4xl font-bold">Let&apos;s Connect</h2>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-7">
              <p className="mb-2 text-slate-400">Email</p>
              <p className="text-xl font-semibold break-all">123ahmed456fcb@gmail.com</p>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-7">
              <p className="mb-2 text-slate-400">LinkedIn</p>
              <a
                href="https://www.linkedin.com/in/ahmed-mohamed-1561243ab"
                target="_blank"
                rel="noreferrer"
                className="text-xl font-semibold text-white hover:text-blue-400 break-all"
              >
                linkedin.com/in/ahmed-mohamed-1561243ab
              </a>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-7">
              <p className="mb-2 text-slate-400">GitHub</p>
              <a
                href="https://github.com/AhmedGIT245whsfj"
                target="_blank"
                rel="noreferrer"
                className="text-xl font-semibold text-white hover:text-blue-400 break-all"
              >
                github.com/AhmedGIT245whsfj
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
