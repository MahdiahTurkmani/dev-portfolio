import "./styles/app.css";

import Navbar from "./components/Navbar";
import Header from "./components/Header";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import FeedbackWall from "./components/FeedbackWall";
import ThemeToggle from "./components/ThemeToggle";
import ScrollProgress from "./components/ScrollProgress";
import ProjectUpdates from "./components/ProjectUpdates";

function App() {

  return (

    <div className="app">
      

      <ScrollProgress />

      <ThemeToggle />

      <Navbar />

      <Header />

      <About />

      <Skills />

      <Projects />

      <ProjectUpdates />

      <FeedbackWall />

      <Contact />

    </div>

  );
}

export default App;

