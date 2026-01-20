import React, {useState, useRef} from "react";
import emailjs from "@emailjs/browser";

import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  Database,
  Layout,
  Brain,
} from "lucide-react";

function Home() {

const form = useRef();

const sendEmail = (e) => {
  e.preventDefault();

  emailjs
    .sendForm("service_f0sfvf2", "template_beizgvq", form.current, {
      publicKey: "AfyOkia2TFBRE3Ev7",
    })
    .then(
      () => {
        alert("Message Sent Successfully!");
        e.target.reset();
      },
      (error) => {
        alert("Failed...", error.text);
      },
    );
};



  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans selection:bg-cyan-500 selection:text-slate-900">
      {/* 1. HERO SECTION (Intro) */}
      <header className="container mx-auto px-6 py-20 md:py-32 flex flex-col items-start justify-center min-h-[80vh]">
        <p className="text-cyan-400 font-mono mb-4 text-lg">Hi, my name is</p>
        <h1 className="text-6xl md:text-8xl font-bold text-slate-100 mb-4 tracking-tight">
          Suraj Gupta
        </h1>
        <h2 className="text-4xl md:text-6xl font-bold text-slate-400 mb-8">
          I build things for the web.
        </h2>
        <p className="max-w-xl text-lg text-slate-400 mb-10 leading-relaxed">
          I'm an MCA Graduate and Full Stack Developer specializing in the{" "}
          <span className="text-cyan-400 font-bold">MERN Stack</span>.
          Currently, I'm focused on building accessible, AI-integrated
          human-centered products.
        </p>
        <div className="flex gap-4">
          <a
            href="#projects"
            className="border-2 border-cyan-400 text-cyan-400 px-8 py-3 rounded hover:bg-cyan-400/10 transition duration-300 font-bold"
          >
            Check my Work
          </a>
          <a
            href="mailto:surajsrggupta@gmail.com"
            className="flex items-center gap-2 px-8 py-3 bg-cyan-600 text-white rounded hover:bg-cyan-700 transition duration-300 font-bold"
          >
            <Mail size={20} /> Hire Me
          </a>
        </div>
      </header>

      {/* 2. SKILLS SECTION */}
      <section className="bg-slate-800/50 py-20">
        <div className="container mx-auto px-6">
          <h3 className="text-2xl font-bold text-slate-100 flex items-center gap-2 mb-10">
            <span className="text-cyan-400">01.</span> Technical Skills
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Skill Cards */}
            <SkillCard
              icon={<Layout size={32} />}
              title="Frontend"
              skills="React.js, Tailwind, HTML5"
            />
            <SkillCard
              icon={<Database size={32} />}
              title="Backend"
              skills="Node.js, Express, MongoDB"
            />
            <SkillCard
              icon={<Brain size={32} />}
              title="AI Integration"
              skills="Google Gemini API, REST APIs"
            />
            <SkillCard
              icon={<Code2 size={32} />}
              title="Tools"
              skills="Git, VS Code, Postman"
            />
          </div>
        </div>
      </section>

      {/* 3. PROJECTS SECTION (Main Maal) */}
      <section id="projects" className="container mx-auto px-6 py-24">
        <h3 className="text-2xl font-bold text-slate-100 flex items-center gap-2 mb-12">
          <span className="text-cyan-400">02.</span> Featured Projects
        </h3>

        {/* Project Card: AI Task Manager */}
        <div className="bg-slate-800 rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-cyan-900/20 transition duration-300 border border-slate-700 group">
          <div className="md:flex">
            {/* Left: Content */}
            <div className="p-8 md:w-2/3">
              <p className="text-cyan-400 font-mono text-sm mb-2">
                Featured Project
              </p>
              <h4 className="text-3xl font-bold text-slate-100 mb-4 group-hover:text-cyan-400 transition">
                AI-Powered Smart Task Manager
              </h4>
              <div className="bg-slate-900/80 p-6 rounded-lg mb-6 text-slate-300 shadow-inner">
                A full-stack productivity app that uses{" "}
                <strong className="text-cyan-400">Google Gemini AI</strong> to
                automatically break down complex goals into actionable steps.
                Features include JWT Authentication, secure password hashing,
                and a responsive UI.
              </div>
              <ul className="flex flex-wrap gap-4 font-mono text-sm text-slate-400 mb-8">
                <li>MongoDB</li>
                <li>Express</li>
                <li>React</li>
                <li>Node.js</li>
                <li>Gemini API</li>
              </ul>
              <div className="flex gap-6">
                <a
                  href="https://github.com/surajsrggupta/Task-Manager-MERN"
                  className="text-slate-300 hover:text-cyan-400 transition"
                  title="GitHub Repo"
                >
                  <Github size={24} />
                </a>
                <a
                  href="#"
                  className="text-slate-300 hover:text-cyan-400 transition"
                  title="Live Link"
                >
                  <ExternalLink size={24} />
                </a>
              </div>
            </div>
            {/* Right: Abstract Visual (Placeholder for screenshot) */}
            <div className="bg-slate-900 md:w-1/3 flex items-center justify-center border-l border-slate-700">
              <div className="text-slate-600 font-bold text-xl rotate-0 md:-rotate-90">
                LIVE PREVIEW
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CONTACT FORM SECTION */}
      <section className="container mx-auto px-6 py-20 max-w-4xl">
        <h3 className="text-2xl font-bold text-slate-100 mb-8 flex items-center gap-2">
          <span className="text-cyan-400">03.</span> Get In Touch
        </h3>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="bg-slate-800 p-8 rounded-xl border border-slate-700 shadow-lg"
        >
          <div className="mb-6">
            <label className="block text-slate-400 mb-2 font-mono text-sm">
              Name
            </label>
            <input
              type="text"
              name="user_name"
              required
              className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-slate-100 focus:border-cyan-400 outline-none transition"
              placeholder="Enter Your Name"
            />
          </div>
          <div className="mb-6">
            <label className="block text-slate-400 mb-2 font-mono text-sm">
              Email
            </label>
            <input
              type="email"
              name="user_email"
              required
              className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-slate-100 focus:border-cyan-400 outline-none transition"
              placeholder="Enter Your Email"
            />
          </div>
          <div className="mb-6">
            <label className="block text-slate-400 mb-2 font-mono text-sm">
              Message
            </label>
            <textarea
              name="message"
              required
              rows="4"
              className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-slate-100 focus:border-cyan-400 outline-none transition"
              placeholder="Leave Your Message..."
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 rounded transition duration-300"
          >
            Send Message
          </button>
        </form>
      </section>

      {/* 4. FOOTER */}
      <footer className="text-center py-8 text-slate-500 font-mono text-sm">
        <p>Built by Suraj Gupta using React & Tailwind.</p>
        <div className="flex justify-center gap-4 mt-4">
          <a href="#" className="hover:text-cyan-400">
            <Github size={18} />
          </a>
          <a href="#" className="hover:text-cyan-400">
            <Linkedin size={18} />
          </a>
        </div>
      </footer>
    </div>
  );
}

// Helper Component for Skills
function SkillCard({ icon, title, skills }) {
  return (
    <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 hover:border-cyan-400/50 hover:-translate-y-2 transition duration-300">
      <div className="text-cyan-400 mb-4">{icon}</div>
      <h4 className="text-xl font-bold text-slate-200 mb-2">{title}</h4>
      <p className="text-slate-400 text-sm">{skills}</p>
    </div>
  );
}

export default Home;
