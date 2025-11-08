import React from "react";
import Button from "./Button";
const projects = [
  {
    title: "Notes App",
    desc: "React + LocalStorage notes app with CRUD and search.",
    tech: ["React", "Tailwind", "LocalStorage"],
    url: "#"
  },
  {
    title: "Portfolio Website",
    desc: "This site — responsive, accessible, and deploy-ready.",
    tech: ["React", "Vite", "Tailwind"],
    url: "#"
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
      <header className="max-w-4xl mx-auto px-6 py-8 flex items-center justify-between">
        <h1 className="text-2xl font-extrabold tracking-tight">Imran Bhat</h1>
        <nav className="space-x-4 text-sm">
          <a href="#projects" className="hover:underline">Projects</a>
          <a href="#skills" className="hover:underline">Skills</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto px-6">
        {/* Hero */}
        <section className="rounded-2xl p-8 bg-white shadow-sm">
          <div className="md:flex md:items-center md:justify-between">
            <div>
              <p className="text-sm text-gray-500">B.Tech CSE — University of Kashmir</p>
              <h2 className="mt-4 text-3xl font-bold">Front-end Developer Intern (aspiring)</h2>
              <p className="mt-3 text-gray-600">I build clean, accessible web interfaces using JavaScript, React, and Tailwind CSS. Currently seeking internship opportunities.</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href="mailto:imranbhatnc@gmail.com" className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">Email</a>
                <a href="https://github.com/Imran-Bhat-Cs" target="_blank" rel="noreferrer" className="inline-block px-4 py-2 border border-gray-200 rounded-lg text-sm">GitHub</a>
              </div>
            </div>

            <div className="mt-6 md:mt-0 flex-shrink-0">
              <div className="w-36 h-36 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-blue-800 font-bold">Im</div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mt-8">
          <h3 className="text-xl font-semibold">Projects</h3>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((p) => (
              <article key={p.title} className="p-4 bg-white rounded-lg shadow-sm">
                <h4 className="font-bold">{p.title}</h4>
                <p className="mt-2 text-sm text-gray-600">{p.desc}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  {p.tech.map((t) => (
                    <span key={t} className="px-2 py-1 bg-gray-100 rounded">{t}</span>
                  ))}
                </div>
                <div className="mt-4">
                  <a href={p.url} className="text-sm font-medium text-blue-600 hover:underline">View</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="mt-8">
          <h3 className="text-xl font-semibold">Skills</h3>
          <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <h5 className="font-medium">Languages</h5>
              <p className="mt-2 text-sm text-gray-600">JavaScript, C, C++</p>
            </div>
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <h5 className="font-medium">Frontend</h5>
              <p className="mt-2 text-sm text-gray-600">HTML5, CSS3, Tailwind, React</p>
            </div>
            <div className="p-4 bg-white rounded-lg shadow-sm">
              <h5 className="font-medium">Concepts</h5>
              <p className="mt-2 text-sm text-gray-600">DSA, Responsive Design, Git</p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-8 mb-16">
          <h3 className="text-xl font-semibold">Contact</h3>
          <div className="mt-3 p-4 bg-white rounded-lg shadow-sm">
            <p className="text-sm text-gray-600">Email: <a href="mailto:imranbhatnc@gmail.com" className="text-blue-600">imranbhatnc@gmail.com</a></p>
            <p className="text-sm text-gray-600">Phone: +91-7006205914</p>
            <p className="text-sm text-gray-600">GitHub: <a href="https://github.com/Imran-Bhat-Cs" className="text-blue-600">github.com/Imran-Bhat-Cs</a></p>
          </div>
        </section>
      </main>

      <footer className="text-center py-6 text-xs text-gray-500">
        © {new Date().getFullYear()} Imran Bhat — Built with React + Tailwind
      </footer>
      <Button/>
    </div>
  );
}
