import { BrowserRouter, Routes, Route } from "react-router-dom"
import Login from "../pages/Login";
import Home from "../pages/Home";
import Services from "../pages/Services";
import About from "../pages/About";
import Contact from "../pages/Contact";
import SaveLater from "../pages/SaveLater";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/save-later" element={<SaveLater />} />
      </Routes>
    </BrowserRouter>
  )
}
