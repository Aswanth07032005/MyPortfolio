import "bootstrap/dist/css/bootstrap.min.css";
import HomeContents from "./pages/HomeContents";
import { BrowserRouter,Routes,Route, HashRouter } from "react-router-dom";
import HomeNavbar from "./components/HomeNavbar";
import About from "./pages/About";
import Footer from "./components/Footer";
import Skills from "./pages/Skills";
import SkillsDetails from "./pages/SkillsDetails";
import Projects from "./pages/Project";
import Contact from "./pages/Contact";

function App() {
  return (
  <HashRouter>
  <HomeNavbar/>
  <Routes>
    <Route path="/" element={<HomeContents/>} />
    <Route path="/about" element={<About/>} />
    <Route path="/skills" element={<Skills/>} />
    <Route path="/skills/:skillId" element={<SkillsDetails/>} />
    <Route path="/work" element={<Projects/>} />
    <Route path="/contact" element={<Contact/>} />
  </Routes>
  <Footer/>
  </HashRouter>
  
  )
}

export default App;
