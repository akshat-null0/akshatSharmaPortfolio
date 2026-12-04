import "./App.css";
import Header from "./Components/Header/Header";
import AboutMe from "./Components/Sections/AboutMe";
import { Routes, Route } from "react-router-dom";
import Projects from "./Components/Sections/Projects";
import Contact from "./Components/Sections/Contact";
import Resume from "./Components/Sections/Resume";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<AboutMe />} />
        <Route path="/Aboutme" element={<AboutMe />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Resume" element={<Resume />} />
      </Routes>
    </>
  );
}

export default App;
