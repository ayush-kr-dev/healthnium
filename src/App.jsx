import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Foundations from "./pages/Foundations";
import Medicines from "./pages/Medicines";
import LearningHub from "./pages/LearningHub";
import About from "./pages/About";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Foundations />} />
        <Route path="/medicines" element={<Medicines />} />
        <Route path="/learning" element={<LearningHub />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
