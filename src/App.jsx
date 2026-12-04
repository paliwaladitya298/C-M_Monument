import { Navigate, Route, Routes } from "react-router-dom";
import AboutPage from "./pages/About.jsx";
import ContactPage from "./pages/Contact.jsx";
import GalleryPage from "./pages/Gallery.jsx";
import HomePage from "./pages/Home.jsx";
import QuoteRequestPage from "./pages/QuoteRequest.jsx";
import ServicesPage from "./pages/Services.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/gallery" element={<GalleryPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/quote" element={<QuoteRequestPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
