import React from "react";
import { useLocation } from "react-router-dom";
import { Routes, Route } from "react-router-dom";
import HomePage from "./components/Home";
import AboutPage from "./components/About";
import ProductsPage from "./components/Products";
import BlogPage from "./components/Blogs";
import ContactPage from "./components/ContactPage/Contact";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import RevealOnScroll from "./components/RevealOnScroll";
import Solutions from "./components/Solutions/Solutions";
import SolutionTemplate from "./components/Solutions/SolutionTemplate";
import ContactSection from "./components/ContactSection";
import ProductDetail from "./components/ProductDetail";
import ScrollToTop from "./components/ScrollToTop";


const App = () => {
    const Location = useLocation();
    const getContact = Location.pathname === "/contact" || Location.pathname === '/about';
    return (
        <div className="min-h-screen flex flex-col font-sans overflow-x-hidden bg-white">
            <Navbar />
            <ScrollToTop />
            {/* flex-grow ensures the footer stays at the bottom on short pages */}
            <main className="relative">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<RevealOnScroll><AboutPage /></RevealOnScroll>} />
                    <Route path="/products" element={<RevealOnScroll><ProductsPage /></RevealOnScroll>} />
                    <Route path="/solutions" element={<RevealOnScroll><Solutions /></RevealOnScroll>} />
                    <Route path="/solutions/:id" element={<RevealOnScroll><SolutionTemplate /></RevealOnScroll>} />
                    <Route path="/blog" element={<RevealOnScroll><BlogPage /></RevealOnScroll>} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/product/:productId" element={<ProductDetail />} />
                </Routes>
            </main>

            {/* Render the Global Footer on every page EXCEPT the home page.
                The home page already has its own integrated bottom stats.
            */}
            {!getContact && <ContactSection />}
            <Footer />
        </div>
    );
};

export default App;
