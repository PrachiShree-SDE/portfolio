import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import emailjs from "@emailjs/browser";

import image from "../assets/image.png";
import github from "../assets/github.svg";
import linkedin from "../assets/linkedin.svg";
import twitter from "../assets/twitter.svg";
import about from "../assets/about.png";
import exp from "../assets/exp.svg";
import location from "../assets/location.svg";
import html from "../assets/html.png";
import css from "../assets/css.png";
import javascript from "../assets/javascript.png";
import react from "../assets/react.png";
import tailwindcss from "../assets/tailwindcss.png";
import git from "../assets/git.png";
import textutil from "../assets/textutil.png";
import newsmonkey from "../assets/newsMonkey.png";
import inotebook from "../assets/inotebook.png";
import pokedex from "../assets/pokedex.png";
import email from "../assets/email.svg";
import phone from "../assets/phone.svg";
import Footer from "./Footer";
import ProjectCarousel from "./ProjectCarousel.jsx";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaServer,
  FaMobileAlt,
  FaCode,
  FaDatabase,
  FaMapMarkerAlt,
  FaCalendarAlt,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiTypescript,
} from "react-icons/si";

const Body = () => {
  const form = useRef();
  const routeLocation = useLocation();

  useEffect(() => {
    if (routeLocation.hash === "#experience") {
      document.getElementById("experience")?.scrollIntoView();
    }
  }, [routeLocation.hash, routeLocation.pathname]);

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        "service_l6dmxmi",
        "template_811h7hi",
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )
      .then(() => {
        alert("Message sent successfully 🚀");
        form.current.reset();
      })
      .catch((error) => {
        console.log(error);
        alert("Failed to send message ❌");
      });
  };

  return (
    <div className="w-full overflow-x-hidden transition-colors duration-300">
      {/* HERO SECTION - Exact Colors: Blue-100 / Slate-900 */}
      <section className="min-h-screen flex flex-col-reverse md:flex-row items-center justify-center gap-10 px-6 py-16 md:px-16 lg:px-24 bg-blue-100 dark:bg-slate-900">
        <div className="w-full md:w-1/2 text-center md:text-left space-y-6">
          <h3 className="font-bold text-2xl text-blue-800 dark:text-blue-300">
            Hi, I'm
          </h3>
          <h1 className="font-extrabold text-5xl sm:text-6xl text-blue-950 dark:text-white leading-tight tracking-tight">
            Prachi Shree
          </h1>
          <h2 className="font-semibold text-2xl sm:text-4xl text-blue-700 dark:text-blue-400">
            MERN Stack Developer
          </h2>

          <p className="text-lg font-medium text-slate-600 dark:text-slate-300">
            Full Stack Web Developer | MongoDB | Express.js | React.js | Node.js
          </p>

          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-xl mx-auto md:mx-0 leading-relaxed">
            I build full-stack web applications using MongoDB, Express.js,
            React.js and Node.js. Passionate about creating scalable backend
            APIs and responsive user experiences.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
            <Link to="/contact">
              <button className="w-full sm:w-auto px-10 py-3.5 bg-blue-600 hover:bg-blue-700 transition-all rounded-xl text-white font-bold shadow-lg active:scale-95">
                Hire Me
              </button>
            </Link>
            <Link to="/project">
              <button className="w-full sm:w-auto px-10 py-3.5 border-2 border-slate-800 dark:border-slate-400 rounded-xl font-bold text-black dark:text-white hover:bg-white dark:hover:bg-slate-800 transition-all active:scale-95">
                View Project
              </button>
            </Link>
          </div>

          <div className="flex gap-4 pt-6 justify-center md:justify-start">
            {[
              { src: github, link: "https://github.com/PrachiShree-SDE" },
              {
                src: linkedin,
                link: "https://www.linkedin.com/in/prachishree111/",
              },
              { src: twitter, link: "https://x.com/prachishree15" },
            ].map((item, i) => (
              <a
                key={i}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="bg-white dark:bg-slate-700 p-3.5 rounded-2xl shadow-md hover:scale-110 hover:shadow-blue-200 dark:hover:shadow-blue-900 transition-all"
              >
                <img
                  src={item.src}
                  className="w-6 h-6 dark:invert"
                  alt="social"
                />
              </a>
            ))}
          </div>
        </div>

        <div className="w-full md:w-1/2 flex justify-center">
          <div className="relative group">
            <div className="absolute inset-0 bg-blue-400 blur-3xl opacity-30 rounded-full scale-110 transition-transform group-hover:scale-125 duration-700"></div>
            <img
              className="relative w-72 h-85 md:w-80 md:h-[450px] rounded-full md:rounded-full border-4 border-white dark:border-slate-700 shadow-2xl object-cover transition-all duration-500"
              src={image}
              alt="Prachi"
            />
          </div>
        </div>
      </section>

      {/* ABOUT SECTION - Exact Colors: Blue-50 / Slate-800 */}
      <section className="bg-blue-50 dark:bg-slate-800 px-6 py-24">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <img
            className="w-full max-w-sm rounded-3xl shadow-2xl"
            src={about}
            alt="About"
          />
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl font-bold text-blue-900 dark:text-blue-300 underline decoration-blue-500 underline-offset-[12px] mb-10">
              About Me
            </h1>
            <p className="text-xl text-gray-800 dark:text-gray-300 leading-relaxed font-medium">
              I am a passionate MERN Stack Developer with hands-on experience in
              building full-stack applications using MongoDB, Express.js,
              React.js, Node.js, JavaScript, REST APIs, JWT Authentication and
              Git. I enjoy solving real-world problems through clean and
              scalable code. Currently working as a Full Stack Engineer at
              TTFA Academy, I contribute to developing and integrating scalable
              web applications, building backend workflows, and creating
              responsive user interfaces.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12">
              <div className="flex items-center gap-5 p-6 bg-white dark:bg-slate-700 rounded-2xl shadow-sm border border-blue-100 dark:border-slate-600">
                <img src={exp} className="w-10 h-10" alt="Exp" />
                <div>
                  <p className="text-xs uppercase text-gray-500 font-black tracking-widest">
                    Experience
                  </p>
                  <p className="font-bold text-lg dark:text-white">
                    Full Stack Engineer
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-5 p-6 bg-white dark:bg-slate-700 rounded-2xl shadow-sm border border-blue-100 dark:border-slate-600">
                <img src={location} className="w-10 h-10" alt="Loc" />
                <div>
                  <p className="text-xs uppercase text-gray-500 font-black tracking-widest">
                    Location
                  </p>
                  <p className="font-bold text-lg dark:text-white">India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section
        id="experience"
        className="relative isolate scroll-mt-24 overflow-hidden bg-blue-50 dark:bg-slate-950 px-6 py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-blue-100/80 to-transparent dark:from-blue-950/50"
        />
        <div className="relative mx-auto max-w-6xl">
          <div className="mb-10">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.24em] text-blue-600 dark:text-blue-400">
              Career
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-blue-950 dark:text-white sm:text-4xl">
              Professional Experience
            </h1>
          </div>

          <article className="group relative overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-xl shadow-blue-950/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-950/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20 dark:hover:shadow-black/30">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 via-sky-400 to-blue-700"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl transition-opacity duration-300 group-hover:opacity-80"
            />

            <div className="relative grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
              <header className="border-b border-blue-100 p-6 sm:p-8 md:border-b-0 md:border-r dark:border-slate-800 lg:p-10">
                <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Currently Working
                </div>

                <div className="relative border-l-2 border-blue-200 pl-5 dark:border-blue-900">
                  <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full border-2 border-white bg-blue-600 ring-4 ring-blue-100 dark:border-slate-900 dark:ring-blue-950" />
                  <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-blue-700 dark:text-blue-300">
                    TTFA Academy
                  </p>
                  <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                    Full Stack
                    <span className="block text-blue-600 dark:text-blue-400">
                      Engineer
                    </span>
                  </h2>
                </div>

                <dl className="mt-8 space-y-4 text-sm text-slate-600 dark:text-slate-300">
                  <div className="flex items-center gap-3">
                    <FaCalendarAlt
                      aria-hidden="true"
                      className="shrink-0 text-blue-600 dark:text-blue-400"
                    />
                    <dt className="sr-only">Duration</dt>
                    <dd className="font-medium">July 2026 – Present</dd>
                  </div>
                  <div className="flex items-center gap-3">
                    <FaMapMarkerAlt
                      aria-hidden="true"
                      className="shrink-0 text-blue-600 dark:text-blue-400"
                    />
                    <dt className="sr-only">Location</dt>
                    <dd className="font-medium">Noida, India</dd>
                  </div>
                </dl>
              </header>

              <div className="p-6 sm:p-8 lg:p-10">
                <h3 className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                  Responsibilities
                </h3>
                <ul className="space-y-5">
                  {[
                    {
                      Icon: FaCode,
                      text: "Worked across multiple modules of the application, developing and maintaining responsive frontend interfaces and integrating them with backend services using React.js, Node.js, Express.js, and REST APIs.",
                    },
                    {
                      Icon: FaServer,
                      text: "Contributed to backend architecture, developed and maintained multiple backend functionalities, implemented server-side business logic, and handled API development, authentication, and integrations.",
                    },
                    {
                      Icon: FaDatabase,
                      text: "Worked with MongoDB and Mongoose for database design, schema management, data handling, and backend operations. Developed and integrated REST APIs to ensure smooth communication between frontend and backend systems.",
                    },
                    {
                      Icon: FaMobileAlt,
                      text: "Developed responsive and reusable UI components, implemented Figma-based designs using React.js and Tailwind CSS, and worked on multiple application modules, debugging, performance improvements, and deployment-related fixes.",
                    },
                  ].map(({ Icon, text }) => (
                    <li key={text} className="flex gap-4">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-blue-300">
                        <Icon aria-hidden="true" />
                      </span>
                      <p className="text-sm leading-6 text-slate-700 dark:text-slate-300 sm:text-base">
                        {text}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-800">
                  <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                    Technologies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "React.js",
                      "JavaScript",
                      "Node.js",
                      "Express.js",
                      "REST APIs",
                      "MongoDB",
                      "Mongoose",
                      "Tailwind CSS",
                      "Git & GitHub",
                    ].map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800 transition-colors duration-200 hover:border-blue-300 hover:bg-blue-100 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-200 dark:hover:border-blue-700 dark:hover:bg-slate-700"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="pt-20 px-6 bg-blue-100 dark:bg-slate-900">
        <h1 className="text-center font-bold text-4xl text-blue-900 dark:text-blue-300 underline decoration-blue-500 underline-offset-[12px] mb-16">
          My Skills
        </h1>

       <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 max-w-7xl mx-auto pb-6">
          {[
            {
              icon: <FaHtml5 className="text-orange-500 text-4xl" />,
              name: "HTML",
            },
            {
              icon: <FaCss3Alt className="text-blue-500 text-4xl" />,
              name: "CSS",
            },
            {
              icon: <FaJs className="text-yellow-500 text-4xl" />,
              name: "JavaScript",
            },
            {
              icon: <SiTypescript className="text-blue-600 text-4xl" />,
              name: "TypeScript",
            },
            {
              icon: <FaReact className="text-cyan-500 text-4xl" />,
              name: "React",
            },
            {
              icon: <SiRedux className="text-purple-500 text-4xl" />,
              name: "Redux Toolkit",
            },
            {
              icon: <SiTailwindcss className="text-sky-500 text-4xl" />,
              name: "Tailwind CSS",
            },
            {
              icon: <SiNodedotjs className="text-green-600 text-4xl" />,
              name: "Node.js",
            },
            {
              icon: (
                <SiExpress className="text-gray-800 dark:text-white text-4xl" />
              ),
              name: "Express.js",
            },
            {
              icon: <SiMongodb className="text-green-500 text-4xl" />,
              name: "MongoDB",
            },
            {
              icon: <FaGitAlt className="text-orange-600 text-4xl" />,
              name: "Git",
            },
            {
              icon: (
                <FaGithub className="text-black dark:text-white text-4xl" />
              ),
              name: "GitHub",
            },
          ].map((skill, i) => (
            <div key={i} className="flex flex-col items-center group">
              <div className="bg-white dark:bg-slate-800 p-7 rounded-[2rem] shadow-md group-hover:shadow-blue-300 dark:group-hover:shadow-blue-900 group-hover:-translate-y-3 transition-all duration-300">
                {skill.icon}
              </div>

              <p className="mt-4 font-bold text-slate-700 dark:text-white uppercase text-xs tracking-widest text-center">
                {skill.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION - Exact Colors: Blue-50 / Slate-800 */}
      <ProjectCarousel />

      {/* CONTACT SECTION - Exact Colors: Blue-100 / Slate-900 */}
      <section className="bg-blue-100 dark:bg-slate-900 px-6 py-24">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16">
          <div className="flex-1 space-y-10">
            <h1 className="text-5xl font-bold text-blue-900 dark:text-blue-300 underline decoration-blue-500 underline-offset-[12px]">
              Contact Me
            </h1>
            <div className="space-y-6">
              {[
                { img: email, val: "prachishree111@gmail.com" },
                { img: phone, val: "+91 9693409128" },
                { img: location, val: "India" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-5 text-lg text-gray-800 dark:text-gray-200 group"
                >
                  <div className="bg-white dark:bg-slate-700 p-4 rounded-2xl shadow-sm group-hover:bg-blue-600 transition-colors">
                    <img
                      src={item.img}
                      className="h-6 w-6 dark:invert group-hover:invert-0"
                      alt="icon"
                    />
                  </div>
                  <p className="font-semibold hover:text-blue-500 transition-colors cursor-pointer">
                    {item.val}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <form
            ref={form}
            onSubmit={sendEmail}
            className="flex-1 bg-white dark:bg-slate-800 p-10 rounded-[2.5rem] shadow-2xl space-y-5 border border-blue-50 dark:border-slate-700"
          >
            <input
              name="user_name"
              placeholder="Your Name"
              className="w-full p-4.5 py-2 px-2 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium"
              required
            />
            <input
              name="user_email"
              type="email"
              placeholder="Your Email"
              className="w-full p-4.5 py-2 px-2 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all font-medium"
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              className="w-full p-4.5 py-2 px-2 rounded-xl border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none font-medium"
              required
            />
            <button className="w-full py-4.5 py-2 px-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-xl transition-all active:scale-95 text-lg">
              Send Message 🚀
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Body;

// import { useRef } from "react";
// import { Link } from "react-router-dom";
// import emailjs from "@emailjs/browser";

// import image from "../assets/image.png";
// import github from "../assets/github.svg";
// import linkedin from "../assets/linkedin.svg";
// import twitter from "../assets/twitter.svg";
// import about from "../assets/about.png";
// import exp from "../assets/exp.svg";
// import location from "../assets/location.svg";
// import html from "../assets/html.png";
// import css from "../assets/css.png";
// import javascript from "../assets/javascript.png";
// import react from "../assets/react.png";
// import tailwindcss from "../assets/tailwindcss.png";
// import git from "../assets/git.png";
// import email from "../assets/email.svg";
// import phone from "../assets/phone.svg";

// import Footer from "./Footer";

// /* ✅ CORRECT IMPORT */
// import ProjectCarousel from "./ProjectCarousel";

// const Body = () => {
//   const form = useRef();

//   const sendEmail = (e) => {
//     e.preventDefault();

//     emailjs
//       .sendForm(
//         "service_l6dmxmi",
//         "template_811h7hi",
//         form.current,
//         import.meta.env.VITE_EMAILJS_PUBLIC_KEY
//       )
//       .then(() => {
//         alert("Message sent successfully 🚀");
//         form.current.reset();
//       })
//       .catch((error) => {
//         console.log(error);
//         alert("Failed to send message ❌");
//       });
//   };

//   return (
//     <div className="w-full overflow-x-hidden">

//       {/* HERO */}
//       <section className="min-h-screen flex flex-col-reverse md:flex-row items-center justify-center gap-10 px-6 py-16 bg-blue-100 dark:bg-slate-900">
//         <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
//           <h1 className="text-5xl font-bold text-blue-900 dark:text-white">
//             Prachi Shree
//           </h1>
//           <h2 className="text-3xl text-blue-600 dark:text-blue-300">
//             Frontend Developer
//           </h2>

//           <div className="flex gap-4 justify-center md:justify-start">
//             <Link to="/contact">
//               <button className="px-6 py-3 bg-blue-600 text-white rounded-xl">
//                 Hire Me
//               </button>
//             </Link>

//             <Link to="/project">
//               <button className="px-6 py-3 border rounded-xl">
//                 View Projects
//               </button>
//             </Link>
//           </div>
//         </div>

//         <img src={image} className="w-72 rounded-full shadow-xl" />
//       </section>

//       {/* ABOUT */}
//       <section className="bg-blue-50 dark:bg-slate-800 px-6 py-24">
//         <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 items-center">
//           <img src={about} className="w-80 rounded-2xl" />

//           <div>
//             <h2 className="text-4xl font-bold text-blue-900 dark:text-blue-300 mb-4">
//               About Me
//             </h2>
//             <p className="text-gray-700 dark:text-gray-300 text-lg">
//               I am a React Frontend Developer who loves building modern UI.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* SKILLS */}
//       <section className="bg-blue-100 dark:bg-slate-900 py-20">
//         <h2 className="text-center text-4xl font-bold mb-10 text-blue-900 dark:text-blue-300">
//           Skills
//         </h2>

//         <div className="grid grid-cols-3 md:grid-cols-6 gap-6 max-w-5xl mx-auto">
//           {[html, css, javascript, react, tailwindcss, git].map((img, i) => (
//             <img key={i} src={img} className="w-16 mx-auto" />
//           ))}
//         </div>
//       </section>

//       {/* ✅ PROJECT CAROUSEL */}
//       <ProjectCarousel />

//       {/* CONTACT */}
//       <section className="bg-blue-100 dark:bg-slate-900 px-6 py-24">
//         <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">

//           <div>
//             <h2 className="text-4xl font-bold text-blue-900 dark:text-blue-300 mb-4">
//               Contact Me
//             </h2>
//             <p className="text-gray-700 dark:text-gray-300">
//               Let’s build something amazing 🚀
//             </p>
//           </div>

//           <form ref={form} onSubmit={sendEmail} className="bg-white dark:bg-slate-800 p-6 rounded-xl space-y-4">
//             <input name="user_name" placeholder="Name" className="w-full p-3 rounded" />
//             <input name="user_email" placeholder="Email" className="w-full p-3 rounded" />
//             <textarea name="message" placeholder="Message" className="w-full p-3 rounded"></textarea>

//             <button className="w-full bg-blue-600 text-white py-3 rounded-xl">
//               Send
//             </button>
//           </form>
//         </div>
//       </section>

//       <Footer />
//     </div>
//   );
// };

// export default Body;
