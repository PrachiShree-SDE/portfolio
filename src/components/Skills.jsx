import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaTerminal,
  FaCode,
  FaBrain,
  FaServer,
  FaRocket,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiRedux,
  SiTypescript,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const Skills = () => {
  const hoverEffect = "group-hover:scale-110 transition-transform duration-300";

  return (
    <div className="min-h-screen px-6 py-20 md:px-20 bg-blue-50 dark:bg-gray-950 text-slate-800 dark:text-slate-200">
      {/* HEADER */}
      <header className="max-w-4xl mx-auto mb-20 text-center">
        <h1 className="text-5xl font-bold mb-4">
          My <span className="text-blue-600">Skills</span> & Expertise
        </h1>
        <p className="text-lg text-slate-500 dark:text-slate-400">
          Full Stack MERN Developer specializing in building scalable web
          applications, backend APIs, and modern UI systems.
        </p>
      </header>

      {/* CORE SKILLS GRID */}
      <div className="max-w-6xl mx-auto grid items-stretch gap-8 lg:grid-cols-3">
        {/* FRONTEND */}
        <div className="group flex h-full flex-col rounded-3xl bg-white p-8 shadow transition hover:shadow-2xl sm:p-9 dark:bg-slate-900">
          <h2 className="mb-6 flex items-center gap-2 font-semibold text-blue-600">
            <FaCode /> Frontend Development
          </h2>

          <div className="mb-6 grid grid-cols-3 gap-x-2 gap-y-5">
            {[
              { Icon: FaHtml5, label: "HTML5", color: "text-orange-500" },
              { Icon: FaCss3Alt, label: "CSS3", color: "text-blue-500" },
              { Icon: FaJs, label: "JavaScript", color: "text-yellow-400" },
              {
                Icon: SiTypescript,
                label: "TypeScript",
                color: "text-blue-600",
              },
              { Icon: FaReact, label: "React.js", color: "text-cyan-400" },
              {
                Icon: SiTailwindcss,
                label: "Tailwind CSS",
                color: "text-sky-400",
              },
            ].map(({ Icon, label, color }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 text-center"
              >
                <Icon className={`text-3xl ${color}`} aria-hidden="true" />
                <span className="text-xs font-medium leading-tight text-slate-600 dark:text-slate-300">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-auto border-t border-slate-100 pt-5 text-sm leading-7 text-slate-600 dark:border-slate-800 dark:text-slate-400">
            Experienced in building responsive and interactive web interfaces
            using React.js, JavaScript, and TypeScript. Familiar with
            component-based architecture, reusable UI components, React Hooks,
            modern ES6+ features, and responsive design. Skilled in implementing
            clean, user-friendly interfaces using HTML5, CSS3, and Tailwind CSS.
          </p>
        </div>

        {/* BACKEND */}
        <div className="group flex h-full flex-col rounded-3xl bg-white p-8 shadow transition hover:shadow-2xl sm:p-9 dark:bg-slate-900">
          <h2 className="mb-6 flex items-center gap-2 font-semibold text-green-600">
            <FaServer /> Backend Development
          </h2>

          <div className="mb-6 grid grid-cols-3 gap-x-2 gap-y-5">
            {[
              { Icon: SiNodedotjs, label: "Node.js", color: "text-green-500" },
              {
                Icon: SiExpress,
                label: "Express.js",
                color: "text-gray-500 dark:text-white",
              },
              { Icon: SiMongodb, label: "MongoDB", color: "text-green-600" },
            ].map(({ Icon, label, color }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 text-center"
              >
                <Icon className={`text-3xl ${color}`} aria-hidden="true" />
                <span className="text-xs font-medium leading-tight text-slate-600 dark:text-slate-300">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-auto border-t border-slate-100 pt-5 text-sm leading-7 text-slate-600 dark:border-slate-800 dark:text-slate-400">
            Experienced in developing backend applications and RESTful APIs
            using Node.js and Express.js. Familiar with server-side logic, API
            development, authentication, authorization, middleware, database
            integration, and building scalable backend functionality using
            MongoDB and Mongoose.
          </p>
        </div>

        {/* STATE MANAGEMENT */}
        <div className="group flex h-full flex-col rounded-3xl bg-white p-8 shadow transition hover:shadow-2xl sm:p-9 dark:bg-slate-900">
          <h2 className="mb-6 flex items-center gap-2 font-semibold text-purple-600">
            <SiRedux /> State Management
          </h2>

          <div className="mb-6 grid grid-cols-2 gap-y-5">
            {["Redux", "Redux Toolkit"].map((technology) => (
              <div
                key={technology}
                className="flex flex-col items-center gap-2 text-center"
              >
                <SiRedux className="text-3xl text-purple-500" aria-hidden="true" />
                <span className="text-xs font-medium leading-tight text-slate-600 dark:text-slate-300">
                  {technology}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-auto border-t border-slate-100 pt-5 text-sm leading-7 text-slate-600 dark:border-slate-800 dark:text-slate-400">
            Experienced in managing application state using Redux and Redux
            Toolkit. Familiar with centralized state management, slices,
            reducers, actions, asynchronous operations, and maintaining
            predictable data flow across complex React applications.
          </p>
        </div>
      </div>

      {/* EXTRA SKILLS */}
      <div className="max-w-6xl mx-auto mt-16 grid items-stretch gap-8 md:grid-cols-2">
        {/* DEV TOOLS */}
        <div className="flex h-full flex-col rounded-3xl bg-white p-8 shadow dark:bg-slate-900 sm:p-9">
          <h2 className="mb-6 text-xl font-bold">Dev Tools</h2>
          <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { Icon: FaGitAlt, label: "Git", color: "text-orange-600" },
              { Icon: FaGithub, label: "GitHub", color: "text-slate-800 dark:text-white" },
              { Icon: FaTerminal, label: "CLI Tools", color: "text-gray-500" },
              { Icon: VscVscode, label: "VS Code", color: "text-blue-500" },
            ].map(({ Icon, label, color }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 text-center"
              >
                <Icon className={`text-3xl ${color}`} aria-hidden="true" />
                <span className="text-xs font-medium leading-tight text-slate-600 dark:text-slate-300">
                  {label}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-auto border-t border-slate-100 pt-5 text-sm leading-7 text-slate-600 dark:border-slate-800 dark:text-slate-400">
            Comfortable working with Git and GitHub for version control,
            repository management, branching, commits, and collaborative
            development workflows. Familiar with command-line tools, debugging,
            and VS Code development environments.
          </p>
        </div>

        {/* PROGRAMMING FUNDAMENTALS */}
        <div className="flex h-full flex-col rounded-3xl bg-white p-8 shadow dark:bg-slate-900 sm:p-9">
          <h2 className="mb-6 text-xl font-bold">Programming Fundamentals</h2>
          <div className="mb-6 flex flex-wrap gap-3 text-base font-bold text-purple-600">
            {["C++", "Java", "JavaScript", "Python"].map((language) => (
              <span
                key={language}
                className="rounded-full bg-purple-50 px-3 py-1.5 dark:bg-purple-950/40"
              >
                {language}
              </span>
            ))}
          </div>
          <p className="mt-auto border-t border-slate-100 pt-5 text-sm leading-7 text-slate-600 dark:border-slate-800 dark:text-slate-400">
            Strong foundation in programming concepts, data structures and
            algorithms, object-oriented programming, problem-solving, and
            logical thinking. Familiar with writing and understanding programs
            using C++, Java, JavaScript, and Python.
          </p>
        </div>
      </div>

      {/* LEARNING SECTION */}
      <div className="max-w-6xl mx-auto mt-24 px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-600">
            Currently Learning 🚀
          </h2>

          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Continuously expanding my skill set by exploring modern web
            technologies, AI-powered workflows, and scalable application
            architectures.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {/* Agentic AI */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center">
            <FaBrain className="text-5xl text-purple-500 mx-auto mb-4" />
            <h3 className="font-semibold text-lg">Agentic AI</h3>
            <p className="text-sm text-slate-500 mt-2">
              Building intelligent workflows with LLMs, tools, and autonomous
              agents.
            </p>
          </div>

          {/* Generative AI */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center">
            <FaBrain className="text-5xl text-purple-500 mx-auto mb-4" />
            <h3 className="font-semibold text-lg">Generative AI (GenAI)</h3>
            <p className="text-sm text-slate-500 mt-2">
              Exploring generative AI technologies and applications.
            </p>
          </div>

          {/* LangChain */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center">
            <FaBrain className="text-5xl text-green-600 mx-auto mb-4" />
            <h3 className="font-semibold text-lg">LangChain</h3>
            <p className="text-sm text-slate-500 mt-2">
              Exploring LangChain for working with language models.
            </p>
          </div>

          {/* TypeScript */}
          {/* <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center">
            <div className="text-5xl font-bold text-blue-600 mb-4">TS</div>
            <h3 className="font-semibold text-lg">TypeScript</h3>
            <p className="text-sm text-slate-500 mt-2">
              Writing scalable and type-safe applications for better
              maintainability.
            </p>
          </div> */}

          {/* Next.js */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center">
            <div className="text-5xl font-bold dark:text-white mb-4">N</div>
            <h3 className="font-semibold text-lg">Next.js</h3>
            <p className="text-sm text-slate-500 mt-2">
              Learning SSR, SSG, API routes, and full-stack React development.
            </p>
          </div>

          {/* PHP */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center">
            <div className="text-5xl font-bold text-purple-600 mb-4">PHP</div>
            <h3 className="font-semibold text-lg">PHP</h3>
            <p className="text-sm text-slate-500 mt-2">
              Exploring backend development concepts and server-side
              architecture.
            </p>
          </div>

          {/* Scaling Systems */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center">
            <FaRocket className="text-5xl text-blue-500 mx-auto mb-4" />
            <h3 className="font-semibold text-lg">System Design</h3>
            <p className="text-sm text-slate-500 mt-2">
              Understanding scalable architectures, performance optimization,
              and deployment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
