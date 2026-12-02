
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import About from "./pages/About"
import Academics from "./pages/Academics";
import Facilities from "./pages/Facilities";
import Calendar from "./pages/Calendar";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import { LanguageProvider } from "./context/LanguageContext";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <LanguageProvider>
    <BrowserRouter>
    <ScrollToTop/>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/about" element={<About/>}
         />
         <Route path="/academics" element={<Academics />} />
         <Route path="/facilities" element={<Facilities />} />
         <Route path="/calendar" element={<Calendar />} />
         <Route path="/gallery" element={<Gallery />} />
         <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
