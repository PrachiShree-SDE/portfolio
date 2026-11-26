import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Component Imports
import Navbar from "./components/Navbar";
import Body from "./components/Body";
import About from "./components/About";
import Project from "./components/Project";
import ProjectDetail from "./components/ProjectDetail";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

function App() {
  // Initialize from the saved preference or default to dark.
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "light" ? "light" : "dark";
  });

  // Update the <html> class whenever the theme state changes.
  useEffect(() => {
    const root = window.document.documentElement;

    root.classList.toggle("dark", theme === "dark");
  }, [theme]);

  // Persist changes made through the theme toggle.
  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    localStorage.setItem("theme", nextTheme);
    setTheme(nextTheme);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-blue-100 dark:bg-slate-900 transition-colors duration-300">
        
        {/* NAVBAR: Now contains the toggle button internally. 
          We pass 'theme' to show the right icon and 'toggleTheme' to change it.
        */}
        <Navbar theme={theme} toggleTheme={toggleTheme} />

        {/* PAGE CONTENT */}
        <main>
          <Routes>
            <Route path="/" element={<Body />} />
            <Route path="/about" element={<About />} />
            <Route path="/project" element={<Project />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;