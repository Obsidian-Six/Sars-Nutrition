import React, { useState, useEffect } from "react";
import { Menu, X, ChevronDown, ArrowRight, ChevronRight } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import PRODUCT_DATA_RAW from './ProductsData';

const PRODUCT_DATA = Object.fromEntries(
  Object.entries(PRODUCT_DATA_RAW).map(([cat, items]) => [cat, items.map(i => i.name)])
);

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
    const navigate = useNavigate();

    // Prevent mega menu from getting stuck if screen is resized
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setIsMegaMenuOpen(false);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const createSlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const handleNavClick = (path) => {
        navigate(path);
        setIsOpen(false);
        setIsMegaMenuOpen(false);
    };

    // Helper to only trigger mega menu on desktop
    const handleMouseEnter = () => {
        if (window.innerWidth >= 768) setIsMegaMenuOpen(true);
    };

    const navLinkClass = "text-stone-500 hover:text-emerald-600 text-[11px] font-bold uppercase tracking-[0.25em] transition-all relative cursor-pointer";
    const mobileNavLinkClass = "block w-full text-left text-sm font-bold uppercase tracking-[0.3em] text-slate-900 hover:text-emerald-600 py-2";

    return (
        <nav
            className="bg-white text-stone-900 shadow-sm sticky top-0 z-50 border-b border-stone-100 font-sans"
            onMouseLeave={() => setIsMegaMenuOpen(false)}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="flex justify-between h-20 items-center">

                    {/* Logo */}
                    <div
                        className="shrink-0 flex flex-col cursor-pointer group select-none"
                        onClick={() => handleNavClick("/")}
                    >
                        <img
                            src="/transp_logo.png"
                            alt="SARS Nutrition India"
                            className="h-14 md:h-19 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                    </div>

                    {/* --- DESKTOP MENU --- */}
                    <div className="hidden md:flex items-center space-x-10">
                        <button onClick={() => handleNavClick("/")} className={navLinkClass}>Home</button>
                        <button onClick={() => handleNavClick("/about")} className={navLinkClass}>About Us</button>

                        <div className="relative h-20 flex items-center">
                            <button
                                onMouseEnter={handleMouseEnter}
                                onClick={() => handleNavClick("/products")}
                                className={`flex items-center gap-1 ${navLinkClass} ${isMegaMenuOpen ? 'text-emerald-600' : ''}`}
                            >
                                Product Catalog
                                <ChevronDown size={12} className={`transition-transform duration-300 ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
                            </button>
                        </div>

                        <button onClick={() => handleNavClick("/contact")} className={navLinkClass}>Contact</button>
                    </div>

                    {/* --- MOBILE TOGGLE --- */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-stone-800 p-2 hover:bg-stone-50 rounded-full transition-colors"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* --- DESKTOP ONLY MEGA MENU --- */}
            {/* Added a strict 'md:block hidden' check and innerWidth check */}
            <AnimatePresence>
                {isMegaMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="hidden md:block absolute top-20 left-0 w-full bg-white border-b border-stone-200 shadow-2xl z-40 overflow-hidden"
                        onMouseEnter={handleMouseEnter}
                    >
                        <div className="max-w-7xl mx-auto px-12 py-10 grid grid-cols-4 gap-12">
                            {Object.entries(PRODUCT_DATA).map(([category, products]) => (
                                <div key={category} className="space-y-6">
                                    <h3 className="text-emerald-600 text-[9px] font-bold uppercase tracking-[0.3em] border-b border-stone-100 pb-3">
                                        {category}
                                    </h3>
                                    <div className="flex flex-col space-y-2">
                                        {products.map((product) => (
                                            <Link
                                                key={product}
                                                to={`/product/${createSlug(product)}`}
                                                onClick={() => setIsMegaMenuOpen(false)}
                                                className="text-stone-500 hover:text-emerald-700 text-[11px] font-semibold transition-all flex items-center group/item hover:translate-x-1"
                                            >
                                                <ArrowRight size={10} className="mr-2 opacity-0 -ml-4 group-hover/item:opacity-100 group-hover/item:ml-0 transition-all text-emerald-500" />
                                                {product}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* --- MOBILE ONLY MENU --- */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-stone-100 overflow-hidden"
                    >
                        <div className="px-6 py-8 space-y-8 max-h-[85vh] overflow-y-auto">
                            <div className="space-y-4">
                                <button onClick={() => handleNavClick("/")} className={mobileNavLinkClass}>Home</button>
                                <button onClick={() => handleNavClick("/about")} className={mobileNavLinkClass}>About Us</button>
                                <button onClick={() => handleNavClick("/contact")} className={mobileNavLinkClass}>Contact</button>
                            </div>

                            <hr className="border-stone-100" />

                            <div className="space-y-6">
                                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-emerald-600">
                                    Product Index
                                </p>
                                {Object.entries(PRODUCT_DATA).map(([cat, products]) => (
                                    <div key={cat} className="space-y-3">
                                        <p className="text-[9px] font-black text-stone-400 uppercase tracking-widest">{cat}</p>
                                        <div className="flex flex-col gap-3 border-l-2 border-stone-50 ml-1">
                                            {products.map(product => (
                                                <Link
                                                    key={product}
                                                    to={`/product/${createSlug(product)}`}
                                                    onClick={() => setIsOpen(false)}
                                                    className="flex items-center justify-between text-stone-600 text-xs font-medium pl-4 py-1 hover:text-emerald-600"
                                                >
                                                    {product}
                                                    <ChevronRight size={14} className="text-stone-300" />
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;