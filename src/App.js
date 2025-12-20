import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import VideoBackground from "./components/VideoBackground";

import Home from "./pages/Home";
import About from "./pages/About";
import Schedule from "./pages/Schedule";
import Rules from "./pages/Rules";
import Contact from "./pages/Contact";
import EventCategory from "./pages/EventCategory";
import EventDetails from "./pages/EventDetails";
import EventRegister from "./pages/EventRegister";
import Events from './pages/Events';

export default function App() {
  return (
    <BrowserRouter>
      <VideoBackground />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/events" element={<Events />} />
        <Route path="/events/:type" element={<EventCategory />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/rules" element={<Rules />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/event/:eventSlug" element={<EventDetails />} />
        <Route path="/register/:eventSlug" element={<EventRegister />} />
      </Routes>
    </BrowserRouter>
  );
}
